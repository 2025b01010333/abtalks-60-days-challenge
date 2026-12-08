#include <iostream>
using namespace std;

class Node {
public:
    int data;
    Node* left;
    Node* right;

    Node(int val) {
        data = val;
        left = right = NULL;
    }
};

Node* insert(Node* root, int val) {
    Node* newNode = new Node(val);

    if (root == NULL)
        return newNode;

    Node* temp = root;
    Node* parent = NULL;

    while (temp != NULL) {
        parent = temp;

        if (val < temp->data)
            temp = temp->left;
        else if (val > temp->data)
            temp = temp->right;
        else {
            delete newNode;
            return root;
        }
    }

    if (val < parent->data)
        parent->left = newNode;
    else
        parent->right = newNode;

    return root;
}

bool search(Node* root, int key) {
    Node* temp = root;

    while (temp != NULL) {
        if (temp->data == key)
            return true;

        if (key < temp->data)
            temp = temp->left;
        else
            temp = temp->right;
    }

    return false;
}

void inorder(Node* root) {
    if (root == NULL) return;

    inorder(root->left);
    cout << root->data << " ";
    inorder(root->right);
}

int main() {
    Node* root = NULL;

    root = insert(root, 50);
    root = insert(root, 30);
    root = insert(root, 70);
    root = insert(root, 20);
    root = insert(root, 40);

    cout << "BST: ";
    inorder(root);

    int key = 40;

    if (search(root, key))
        cout << "\nElement found";
    else
        cout << "\nElement not found";

    return 0;
}