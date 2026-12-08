#include <iostream>
#include <string>
using namespace std;

class Stack
{
private:
    char *arr;
    int top;
    int size;

public:
    // Constructor
    Stack(int s)
    {
        size = s;
        arr = new char[size];
        top = -1;
    }

    // Destructor
    ~Stack()
    {
        delete[] arr;
    }

    void push(char ch)
    {
        if (top == size - 1)
        {
            cout << "Stack Overflow!" << endl;
        }
        else
        {
            top++;
            arr[top] = ch;
        }
    }

    char pop()
    {
        if (top == -1)
        {
            return '\0';
        }
        else
        {
            return arr[top--];
        }
    }
};

int main()
{
    string str;

    cout << "Enter a string: ";
    getline(cin, str);

    // Create a dynamic stack of required size
    Stack s(str.length());

    // Push all characters
    for (int i = 0; i < str.length(); i++)
    {
        s.push(str[i]);
    }

    // Pop all characters
    cout << "Reversed String: ";
    for (int i = 0; i < str.length(); i++)
    {
        cout << s.pop();
    }

    return 0;
}