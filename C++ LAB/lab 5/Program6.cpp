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

int countTwoChildren(Node* root) {
    if (root == NULL)
        return 0;

    int count = 0;

    if (root->left != NULL && root->right != NULL)
        count = 1;

    return count + countTwoChildren(root->left)
                 + countTwoChildren(root->right);
}

int main() {
    Node* root = new Node(1);
    root->left = new Node(2);
    root->right = new Node(3);
    root->left->left = new Node(4);
    root->left->right = new Node(5);

    cout << "Nodes having 2 children: "
         << countTwoChildren(root);

    return 0;
}