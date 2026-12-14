"""
5
AAA
ABBA
ABABA
ABCA
PALINDROME
"""
count = int(input())
items = []
recursionCount = [0]
for i in range(count):
    items.append(input())


def recursion(s, l, r):
    recursionCount[0] += 1
    if(l >= r):
        return 1
    elif(s[l] != s[r]):
        return 0
    else:
        return recursion(s, l+1, r-1)

def isPalindrome(s):
    return recursion(s, 0, len(s)-1)


for i in items:
    print(isPalindrome(i), recursionCount[0])
    recursionCount[0] = 0