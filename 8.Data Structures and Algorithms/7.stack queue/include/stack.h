#ifndef STACK_H
#define STACK_H

#include <iostream>

class StackNode {
public:
    int data;
    StackNode* next;

    StackNode(int value) {
        data = value;
        next = nullptr;
    }
};

class Stack {
    int count;
    StackNode* topNode;

public:
    Stack() {
        count = 0;
        topNode = nullptr;
    }

    Stack(const Stack&) = delete;
    Stack& operator=(const Stack&) = delete;

    void push(int value) {
        StackNode* newNode = new StackNode(value);
        newNode->next = topNode;
        topNode = newNode;
        count++;
    }

    void pop() {
        if (!topNode) return;
        StackNode* temp = topNode;
        topNode = topNode->next;
        delete temp;
        count--;
    }

    int top() const {
        if (!topNode) return -1;
        return topNode->data;
    }

    bool isEmpty() const {
        return topNode == nullptr;
    }

    int size() const {
        return count;
    }

    void clear() {
        while (topNode) {
            StackNode* temp = topNode;
            topNode = topNode->next;
            delete temp;
        }
        count = 0;
    }

    ~Stack() {
        clear();
    }
};

#endif