export default {
  title: "從 1 加到 N",
  statement: `輸入一個正整數 N，計算從 1 加到 N 的總和。 N 的範圍為 1 到 1000。`,
  sampleInput: `5`,
  sampleOutput: `15`,
  code: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;

    int sum = 0;
    for (int i = 1; i <= n; i++) {
        sum += i;
    }

    cout << sum << endl;
    return 0;
}`,
};
