#ifndef QUEUE2STACK_H
#define QUEUE2STACK_H

#include <iostream>
#include "stack.h"

class Queue2Stack {
    Stack firstStack;
    Stack secondStack;
    
    public:
    Queue2Stack() = default;
    Queue2Stack(const Queue2Stack&) = delete;
    Queue2Stack& operator=(const Queue2Stack&) = delete;

    void push(int data) {
        firstStack.push(data);
    }

    void pop() {
        if (secondStack.isEmpty()) 
        {
            while(!firstStack.isEmpty())
            {
                secondStack.push(firstStack.top());
                firstStack.pop();
            }
        }
        secondStack.pop();
    }

    int front() {
        if (isEmpty()) return -1;
        if (secondStack.isEmpty()) 
        {
            while(!firstStack.isEmpty())
            {
                secondStack.push(firstStack.top());
                firstStack.pop();
            }
        }
        std::cout << secondStack.top() << std::endl;
        return secondStack.top();
    }

    int size() {return firstStack.size() + secondStack.size();}

    bool isEmpty() const {
        return firstStack.isEmpty() && secondStack.isEmpty();
    }

    void clear() {
        firstStack.clear();
        secondStack.clear();
    }
};

#endif