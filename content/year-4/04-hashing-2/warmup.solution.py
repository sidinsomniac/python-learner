def follows(pattern, headline):
    words = headline.split(" ")
    if len(words) != len(pattern):
        return False
    letter_to_word = {}
    word_to_letter = {}
    for letter, word in zip(pattern, words):
        if letter_to_word.setdefault(letter, word) != word or word_to_letter.setdefault(word, letter) != letter:
            return False
    return True
