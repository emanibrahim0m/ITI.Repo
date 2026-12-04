#include <iostream>
#include "../include/queue2stack.h"
#include "../include/stack2queue.h"

int main() {
    Queue2Stack newQueue;
    Stack2Queue newStack;

    newQueue.push(1);
    newQueue.push(2);
    newQueue.push(3);

    newQueue.front();
    std::cout << "size" << newQueue.size() << std::endl;

    newQueue.pop();
    newQueue.front();
    std::cout << "size" <<  newQueue.size() << std::endl;

    newQueue.pop();
    newQueue.front();
    std::cout <<  "size" <<  newQueue.size() << std::endl;

    newQueue.pop();
    std::cout <<  "size" <<  newQueue.size() << std::endl;
    newQueue.front();


    newStack.enqueue(4);
    newStack.enqueue(5);
    newStack.enqueue(6);

    newStack.top();
    std::cout <<  "top" <<  newStack.size() << std::endl;

    newStack.dequeue();
    newStack.top();
    std::cout << "top" <<  newStack.size() << std::endl;

    newStack.dequeue();
    newStack.top();
    std::cout << "top" <<  newStack.size() << std::endl;

    newStack.dequeue();
    newStack.top();
    std::cout << "top" <<  newStack.size() << std::endl;
}