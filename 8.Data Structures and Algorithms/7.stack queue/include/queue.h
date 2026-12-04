#ifndef QUEUE_H
#define QUEUE_H

class QueueNode {
public:
    int data;
    QueueNode* next;

    explicit QueueNode(int value) {
        data = value;
        next = nullptr;
    }
};

class Queue {
    QueueNode* frontNode;
    QueueNode* rearNode;
    int count;

public:
    Queue() {
        frontNode = nullptr;
        rearNode = nullptr;
        count = 0;
    }

    Queue(const Queue&) = delete;
    Queue& operator=(const Queue&) = delete;

    void enqueue(int value) {
        QueueNode* newNode = new QueueNode(value);
        if (!rearNode) {
            frontNode = newNode;
            rearNode = newNode;
        } else {
            rearNode->next = newNode;
            rearNode = newNode;
        }
        count++;
    }

    void dequeue() {
        if (!frontNode) return;
        QueueNode* temp = frontNode;
        frontNode = frontNode->next;
        if (!frontNode) {
            rearNode = nullptr;
        }
        delete temp;
        count--;
    }

    int front() const {
        if (!frontNode) return -1;
        return frontNode->data;
    }

    bool isEmpty() const {
        return frontNode == nullptr;
    }

    int size() const {
        return count;
    }

    void clear() {
        while (frontNode) {
            QueueNode* temp = frontNode;
            frontNode = frontNode->next;
            delete temp;
        }
        rearNode = nullptr;
        count = 0;
    }

    ~Queue() {
        clear();
    }
};

#endif