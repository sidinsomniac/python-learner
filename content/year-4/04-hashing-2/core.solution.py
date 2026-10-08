from collections import Counter

PUNCTUATION = ".,!?:;\"'"


def top_words(articles, k, boring):
    counts = Counter()
    for article in articles:
        for piece in article.split():
            word = piece.lower().strip(PUNCTUATION)
            if word and word not in boring:
                counts[word] += 1
    ranked = sorted(counts.items(), key=lambda pair: (-pair[1], pair[0]))
    return ranked[:k]
