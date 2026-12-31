import json
import math
import re
from pathlib import Path

STOPWORDS = {
"the", "a", "an", "and", "or", "of", "to", "in", "is", "are", "that",
"with", "from", "for", "by", "into", "it", "its", "as", "be",
"le", "la", "les", "un", "une", "des", "du", "de", "et", "ou", "dans",
"est", "sont", "qui", "que", "avec", "pour", "par", "sur", "au",
"من", "في", "على", "إلى", "عن", "مع", "هذا", "هذه", "التي", "الذي",
"أو", "و", "ما", "هي", "هو", "يكون", "تكون", "أن",
}


def normalize_text(text: str) -> set[str]:
text = text.lower()
text = re.sub(r"[\u064b-\u065f\u0670]", "", text) # إزالة التشكيل العربي البسيط
text = text.replace("أ", "ا").replace("إ", "ا").replace("آ", "ا")
text = text.replace("ى", "ي").replace("ة", "ه")
tokens = re.findall(r"[\w]+", text, flags=re.UNICODE)
return {t for t in tokens if len(t) > 1 and t not in STOPWORDS}


def dice_score(query: str, doc_tokens: set[str]) -> float:
q_tokens = normalize_text(query)
if not q_tokens or not doc_tokens:
return 0.0
overlap = len(q_tokens & doc_tokens)
return (2 * overlap) / (len(q_tokens) + len(doc_tokens))


def build_tfidf_scores(queries_tokens: list[set[str]], docs_tokens: list[set[str]]) -> list[list[float]]:
n_docs = len(docs_tokens)
df = {}
for doc in docs_tokens:
for tok in doc:
df[tok] = df.get(tok, 0) + 1

idf = {tok: math.log((1 + n_docs) / (1 + count)) + 1.0 for tok, count in df.items()}

def vectorize(tokens: set[str]) -> dict[str, float]:
if not tokens:
return {}
vec = {tok: idf.get(tok, 1.0) for tok in tokens}
norm = math.sqrt(sum(v * v for v in vec.values())) or 1.0
return {k: v / norm for k, v in vec.items()}

doc_vecs = [vectorize(d) for d in docs_tokens]
results = []
for q in queries_tokens:
q_vec = vectorize(q)
scores = []
for d_vec in doc_vecs:
score = sum(q_vec[k] * d_vec[k] for k in q_vec if k in d_vec)
scores.append(score)
results.append(scores)
return results


def term_text(term: dict, lang: str) -> str:
name = (term.get("name") or {}).get(lang, "")
desc_map = term.get("descriptions") or {}
desc = desc_map.get(lang, "")
others = " ".join(str(v) for v in desc_map.values())
return f"{name} {desc} {others}"


def evaluate(terms_path: Path, lang: str = "en"):
data = json.loads(terms_path.read_text(encoding="utf-8"))
terms = data.get("terms", data if isinstance(data, list) else [])
if not terms:
raise ValueError("لم يتم العثور على مصطلحات في terms.json")

docs_tokens = [normalize_text(term_text(t, lang)) for t in terms]
term_ids = [t.get("id", f"term_{i}") for i, t in enumerate(terms)]

# استعلامات اختبار مبنية على وصف كل مصطلح (يمكنك إضافة استعلاماتك اليدوية هنا)
test_cases = []
for t in terms:
tid = t.get("id")
desc = (t.get("descriptions") or {}).get(lang) or (t.get("descriptions") or {}).get("en") or ""
if desc:
test_cases.append((desc, tid))

dice_hits = 0
queries_tokens = [normalize_text(q) for q, _ in test_cases]
tfidf_matrix = build_tfidf_scores(queries_tokens, docs_tokens)
tfidf_hits = 0

for idx, (query, expected_id) in enumerate(test_cases):
dice_ranked = sorted(
range(len(terms)),
key=lambda i: dice_score(query, docs_tokens[i]),
reverse=True,
)[:3]
if expected_id in [term_ids[i] for i in dice_ranked]:
dice_hits += 1

tfidf_ranked = sorted(
range(len(terms)),
key=lambda i: tfidf_matrix[idx][i],
reverse=True,
)[:3]
if expected_id in [term_ids[i] for i in tfidf_ranked]:
tfidf_hits += 1

total = len(test_cases)
print(f"اللغة: {lang} | عدد الاختبارات: {total}")
print(f"Dice Top-3 Accuracy: {dice_hits}/{total} ({dice_hits / total * 100:.1f}%)")
print(f"TF-IDF Top-3 Accuracy: {tfidf_hits}/{total} ({tfidf_hits / total * 100:.1f}%)")
if name == "main":
path = Path(file).with_name("terms.json")
for code in ("en", "fr", "ar"):
evaluate(path, code)