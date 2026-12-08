#include <iostream>
using namespace std;

// Binary to Decimal
int binaryToDecimal(string binary) {
    int decimal = 0;

    for (char bit : binary) {
        decimal = decimal * 2 + (bit - '0');
    }

    return decimal;
}

// Decimal to Any Base
string decimalToBase(int decimal, int base) {
    string digits = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    string result = "";

    if (decimal == 0)
        return "0";

    while (decimal > 0) {
        int remainder = decimal % base;
        result = digits[remainder] + result;
        decimal /= base;
    }

    return result;
}

int main() {
    string binary;
    int base;

    cout << "Enter binary number: ";
    cin >> binary;

    cout << "Enter target base (2-36): ";
    cin >> base;

    if (base < 2 || base > 36) {
        cout << "Invalid base!";
        return 0;
    }

    int decimal = binaryToDecimal(binary);
    string answer = decimalToBase(decimal, base);

    cout << "Decimal = " << decimal << endl;
    cout << "Answer in base " << base << " = " << answer << endl;

    return 0;
}