#include <iostream>
using namespace std;

class Stack
{
    int top;
    int arr[100];

public:
    Stack()
    {
        top = -1;
    }

    void push(int x)
    {
        if (top == 99)
        {
            cout << "Stack Overflow";
            return;
        }
        arr[++top] = x;
    }

    int pop()
    {
        if (top == -1)
        {
            return -1;
        }
        return arr[top--];
    }

    bool isEmpty()
    {
        return (top == -1);
    }
};

int main()
{
    Stack s;
    int n;

    cout << "Enter a decimal number: ";
    cin >> n;

    if (n == 0)
    {
        cout << "Binary = 0";
        return 0;
    }

    while (n > 0)
    {
        s.push(n % 2);
        n = n / 2;
    }

    cout << "Binary = ";

    while (!s.isEmpty())
    {
        cout << s.pop();
    }

    return 0;
}