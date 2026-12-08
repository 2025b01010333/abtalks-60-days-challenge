#include <iostream>
using namespace std;

// Node class
class Node
{
public:
    int data;
    Node *next;
};

// Stack class
class Stack
{
private:
    Node *top;

public:
    // Constructor
    Stack()
    {
        top = NULL;
    }

    // Push operation
    void push(int value)
    {
        Node *newNode = new Node();

        newNode->data = value;
        newNode->next = top;
        top = newNode;

        cout << value << " inserted into stack." << endl;
    }

    // Pop operation
    void pop()
    {
        if (top == NULL)
        {
            cout << "Stack Underflow!" << endl;
        }
        else
        {
            Node *temp = top;
            cout << top->data << " deleted from stack." << endl;
            top = top->next;
            delete temp;
        }
    }

    // Peek operation
    void peek()
    {
        if (top == NULL)
        {
            cout << "Stack is Empty!" << endl;
        }
        else
        {
            cout << "Top element is: " << top->data << endl;
        }
    }

    // Display operation
    void display()
    {
        if (top == NULL)
        {
            cout << "Stack is Empty!" << endl;
        }
        else
        {
            Node *temp = top;

            cout << "Stack elements are: ";
            while (temp != NULL)
            {
                cout << temp->data << " ";
                temp = temp->next;
            }
            cout << endl;
        }
    }

    // Destructor
    ~Stack()
    {
        while (top != NULL)
        {
            Node *temp = top;
            top = top->next;
            delete temp;
        }
    }
};

int main()
{
    Stack s;
    int choice = 0, value;

    while (choice != 5)
    {
        cout << "\n===== STACK USING LINKED LIST =====" << endl;
        cout << "1. Push" << endl;
        cout << "2. Pop" << endl;
        cout << "3. Peek" << endl;
        cout << "4. Display" << endl;
        cout << "5. Exit" << endl;
        cout << "Enter your choice: ";
        cin >> choice;

        switch (choice)
        {
        case 1:
            cout << "Enter value: ";
            cin >> value;
            s.push(value);
            break;

        case 2:
            s.pop();
            break;

        case 3:
            s.peek();
            break;

        case 4:
            s.display();
            break;

        case 5:
            cout << "Exiting..." << endl;
            break;

        default:
            cout << "Invalid Choice!" << endl;
        }
    }

    return 0;
}