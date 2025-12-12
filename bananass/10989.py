import sys

# 입력을 빠르게 받기 위한 설정
input = sys.stdin.readline

# 수의 개수 N 받기
n = int(input())

# 숫자는 10,000보다 작거나 같으므로 10001개짜리 리스트 생성 (0으로 초기화)
# 작성하셨던 const result = [] 와 같은 역할입니다.
count_arr = [0] * 10001

# 숫자 개수 세기
for _ in range(n):
    num = int(input())
    count_arr[num] += 1

# 출력하기
for i in range(10001):
    if count_arr[i] != 0:
        # 해당 숫자의 개수만큼 반복 출력
        for _ in range(count_arr[i]):
            print(i)