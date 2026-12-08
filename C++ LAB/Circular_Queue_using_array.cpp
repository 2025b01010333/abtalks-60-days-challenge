#include <iostream>
using namespace std;

#define MAX 5

class CircularQueue {
    int queue[MAX];
    int front, rear;

public:
    CircularQueue() {
        front = -1;
        rear = -1;
    }


    bool isEmpty() {
        return (front == -1);
    }

    bool isFull() {
        return ((rear + 1) % MAX == front);
    }


    void enqueue(int value) {
        if (isFull()) {
            cout << "Queue Overflow\n";
            return;
        }

        if (isEmpty())
            front = 0;

        rear = (rear + 1) % MAX;
        queue[rear] = value;

        cout << value << " inserted\n";
    }


    void dequeue() {
        if (isEmpty()) {
            cout << "Queue Underflow\n";
            return;
        }

        cout << queue[front] << " deleted\n";

        if (front == rear)
            front = rear = -1;
        else
            front = (front + 1) % MAX;
    }

    
    void peek() {
        if (isEmpty())
            cout << "Queue is Empty\n";
        else
            cout << "Front element = " << queue[front] << endl;
    }

    
    void display() {
        if (isEmpty()) {
            cout << "Queue is Empty\n";
            return;
        }

        cout << "Queue elements: ";
        int i = front;

        while (true) {
            cout << queue[i] << " ";
            if (i == rear)
                break;
            i = (i + 1) % MAX;
        }
        cout << endl;
    }
};

int main() {
    CircularQueue q;

    q.enqueue(10);
    q.enqueue(20);
    q.enqueue(30);
    q.enqueue(40);

    q.display();
    q.peek();

    q.dequeue();
    q.dequeue();

    q.display();

    q.enqueue(50);
    q.enqueue(60);
    q.enqueue(70);

    q.display();
    q.peek();

    return 0;
}