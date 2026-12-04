#ifndef STACK2QUEUE_H
#define STACK2QUEUE_H

#include <iostream>
#include "queue.h"

class Stack2Queue {
    Queue firstQueue;
    Queue secondQueue;
    
    public:
    Stack2Queue() = default;
    Stack2Queue(const Stack2Queue&) = delete;
    Stack2Queue& operator=(const Stack2Queue&) = delete;

    void enqueue(int data) {
        firstQueue.enqueue(data);
    }

    void dequeue() {
        if (isEmpty()) return;
        while (firstQueue.size() > 1)
        {
            secondQueue.enqueue(firstQueue.front());
            firstQueue.dequeue();
        }
        secondQueue.dequeue();
        while (!secondQueue.isEmpty())
        {
            firstQueue.enqueue(secondQueue.front());
            secondQueue.dequeue();
        }
    }

    int top() {
        if (isEmpty()) return -1;
        while (firstQueue.size() > 1)
        {
            secondQueue.enqueue(firstQueue.front());
            firstQueue.dequeue();
        }
        std::cout << firstQueue.front();

        secondQueue.enqueue(firstQueue.front());
        firstQueue.dequeue();
        while (!secondQueue.isEmpty())
        {
            firstQueue.enqueue(secondQueue.front());
            secondQueue.dequeue();
        }
        std::cout << firstQueue.front();
        return firstQueue.front();
    }

    bool isEmpty() const {
        return firstQueue.isEmpty() && secondQueue.isEmpty();
    }

    int size() {return firstQueue.size() + secondQueue.size();}

    void clear() {
        firstQueue.clear();
        secondQueue.clear();
    }
};

#endif