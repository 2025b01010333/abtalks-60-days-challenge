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
    if (root == NULL)
        return new Node(val);

    if (val < root->data)
        root->left = insert(root->left, val);
    else if (val > root->data)
        root->right = insert(root->right, val);

    return root;
}

Node* minimum(Node* root) {
    if (root == NULL) return NULL;

    while (root->left != NULL)
        root = root->left;

    return root;
}

Node* maximum(Node* root) {
    if (root == NULL) return NULL;

    while (root->right != NULL)
        root = root->right;

    return root;
}

Node* successor(Node* root, int key) {
    Node* succ = NULL;

    while (root != NULL) {
        if (key < root->data) {
            succ = root;
            root = root->left;
        }
        else if (key > root->data) {
            root = root->right;
        }
        else {
            if (root->right != NULL)
                succ = minimum(root->right);

            break;
        }
    }

    return succ;
}

Node* predecessor(Node* root, int key) {
    Node* pred = NULL;

    while (root != NULL) {
        if (key > root->data) {
            pred = root;
            root = root->right;
        }
        else if (key < root->data) {
            root = root->left;
        }
        else {
            if (root->left != NULL)
                pred = maximum(root->left);

            break;
        }
    }

    return pred;
}

int main() {
    Node* root = NULL;

    root = insert(root, 50);
    root = insert(root, 30);
    root = insert(root, 70);
    root = insert(root, 20);
    root = insert(root, 40);
    root = insert(root, 60);
    root = insert(root, 80);

    cout << "Minimum: " << minimum(root)->data << endl;
    cout << "Maximum: " << maximum(root)->data << endl;

    int key = 50;

    Node* s = successor(root, key);
    Node* p = predecessor(root, key);

    if (s != NULL)
        cout << "Successor: " << s->data << endl;
    else
        cout << "No Successor" << endl;

    if (p != NULL)
        cout << "Predecessor: " << p->data << endl;
    else
        cout << "No Predecessor" << endl;

    return 0;
}