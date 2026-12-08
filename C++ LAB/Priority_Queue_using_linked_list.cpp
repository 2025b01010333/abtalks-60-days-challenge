#include <iostream>
using namespace std;

class Node
{
public:
    int data;
    int priority;
    Node* next;

    Node(int value, int p)
    {
        data = value;
        priority = p;
        next = NULL;
    }
};

class PQ
{
private:
    Node* front;

public:

    PQ()
    {
        front = NULL;
    }

    void enqueue(int value, int p)
    {
        Node* newNode = new Node(value, p);

        // If queue is empty
        if (front == NULL)
        {
            front = newNode;
        }

        // If new node has higher priority
        else if (p < front->priority)
        {
            newNode->next = front;
            front = newNode;
        }

        else
        {
            Node* temp = front;

            while (temp->next != NULL &&
                   temp->next->priority <= p)
            {
                temp = temp->next;
            }

            newNode->next = temp->next;
            temp->next = newNode;
        }
    }

    void dequeue()
    {
        if (front == NULL)
        {
            cout << "Priority Queue is empty" << endl;
            return;
        }

        Node* temp = front;

        cout << "Deleted element: " << temp->data << endl;

        front = front->next;

        delete temp;
    }

    void display()
    {
        if (front == NULL)
        {
            cout << "Priority Queue is empty" << endl;
            return;
        }

        Node* temp = front;

        while (temp != NULL)
        {
            cout << temp->data << "("
                 << temp->priority << ") -> ";

            temp = temp->next;
        }

        cout << "NULL" << endl;
    }
};

int main()
{
    PQ q;

    q.enqueue(10, 2);
    q.enqueue(20, 1);
    q.enqueue(30, 3);
    q.enqueue(70, 1);

    cout << "Priority Queue: ";
    q.display();

    q.dequeue();

    cout << "After deletion: ";
    q.display();

    return 0;
}