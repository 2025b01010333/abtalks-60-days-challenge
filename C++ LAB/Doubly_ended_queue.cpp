#include<iostream>

using namespace std;

class Deque {
private:
    int* arr;
    int front;
    int rear;
    int size;
    int capacity;

public:
    Deque(int cap) {
        capacity = cap;
        arr = new int[capacity];
        front = -1;
        rear = 0;
        size = 0;
    }

    ~Deque() {
        delete[] arr;
    }

    bool isFull() const {
        return size == capacity;
    }

    bool isEmpty() const {
        return size == 0;
    }

    void insertFront(int key) {
        if (isFull()) {
             cout << "Overflow: Deque is full\n";
            return;
        }

        if (isEmpty()) {
            front = 0;
            rear = 0;
        } else {
            
            front = (front - 1 + capacity) % capacity;
        }

        arr[front] = key;
        size++;
    }

    void insertRear(int key) {
        if (isFull()) {
            cout << "Overflow: Deque is full\n";
            return;
        }

        if (isEmpty()) {
            front = 0;
            rear = 0;
        } else {
             
            rear = (rear + 1) % capacity;
        }

        arr[rear] = key;
        size++;
    }

    void deleteFront() {
        if (isEmpty()) {
            std::cout << "Underflow: Deque is empty\n";
            return;
        }

        if (front == rear) {
            front = -1;
            rear = -1;
        } else {
      
            front = (front + 1) % capacity;
        }
        size--;
    }

    void deleteRear() {
        if (isEmpty()) {
            std::cout << "Underflow: Deque is empty\n";
            return;
        }

        if (front == rear) {
            front = -1;
            rear = -1;
        } else {
        
            rear = (rear - 1 + capacity) % capacity;
        }
        size--;
    }

    int getFront() const {
        if (isEmpty()) {
            cout << "Deque is empty\n";
            return -1;
        }
        return arr[front];
    }

    int getRear() const {
        if (isEmpty()) {
            cout << "Deque is empty\n";
            return -1;
        }
        return arr[rear];
    }
};

int main() {
    Deque dq(5);

    dq.insertRear(5);
    dq.insertRear(10);
    dq.insertFront(15);
    dq.insertFront(20);
    cout << "Front element: " << dq.getFront() << "\n";  
     cout << "Rear element: " << dq.getRear() << "\n";   

    dq.deleteFront();
    cout << "After deleting front, new front: " << dq.getFront() << "\n";  

    dq.deleteRear();
   cout << "After deleting rear, new rear: " << dq.getRear() << "\n";  

    return 0;
}