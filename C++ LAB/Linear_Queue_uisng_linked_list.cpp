#include<bits/stdc++.h>
using namespace std;
class LinearQueue{
    private:
    int *arr;
    int front,rear,size;
    public:
    LinearQueue(int s)
    {
    size=s;
    arr= new int[size];
    front=-1;
    rear=-1;
}
~LinearQueue()   
{
    delete[] arr;
}
bool isEmpty()
{
    return ( front==-1|| front>rear);
}
bool isFull(){
    return ( rear ==size-1);
}
void enqueue(int value){
    if (isFull())
        {
            cout << "Queue Overflow" << endl;
            return;
        }

        if (front == -1)
            front = 0;

        rear++;
        *(arr + rear) = value;
}
void dequeue()
    {
        if (isEmpty())
        {
            cout << "Queue Underflow" << endl;
            return;
        }

        cout << "Deleted Element: " << *(arr + front) << endl;
        front++;

        if (front > rear)
        {
            front = rear = -1;
        }
    }

    void peek()
    {
        if (isEmpty())
        {
            cout << "Queue is Empty" << endl;
        }
        else
        {
            cout << "Front Element: " << *(arr + front) << endl;
        }
    }

    void display()
    {
        if (isEmpty())
        {
            cout << "Queue is Empty" << endl;
            return;
        }

        cout << "Queue: ";
        for (int i = front; i <= rear; i++)
        {
            cout << *(arr + i) << " ";
        }
        cout << endl;
    }
};

int main()
{
    LinearQueue q(5);

    q.enqueue(10);
    q.enqueue(20);
    q.enqueue(30);

    q.display();

    q.peek();

    q.dequeue();

    q.display();

    return 0;
}