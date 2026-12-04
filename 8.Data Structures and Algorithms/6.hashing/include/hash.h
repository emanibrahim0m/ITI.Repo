#ifndef HASH_H
#define HASH_H

#include <iostream>

class Node {
    public:
    int data;
    Node* next;

    Node(int data)
    {
        next = nullptr; 
        this->data = data;
    }
};

class HashTable {
    int size = 2;
    Node** table;

    int hashing(int key) {
        return ((key % size) + size) % size;
    }

    public:
    
    HashTable(int size) {
        this-> size = size;
        table = new Node* [size];
        for (int i = 0; i < size; i++) {
            table[i] = nullptr;
        }
    }

    void insertData(int key) {
        int index = hashing(key);

        Node* newNode = new Node(key);
        if (!table[index]) {table[index] = newNode; return;}

        newNode-> next = table[index];
        table[index] = newNode;
    }

    bool searchData(int key) {
        int index = hashing(key);

        Node* tmp = table[index];
        while(tmp) {
            if (tmp->data == key)
                return true;
            tmp = tmp-> next;
        }
        return false;
    }

    void displayData()
    {
        for (int i = 0; i < size; i++)
        {
            Node* tmp = table[i];
            std::cout << "index " << i << ": ";

            while(tmp) {
                std::cout << tmp->data << " - ";
                tmp = tmp-> next;
            }
            std::cout << std::endl;
        }
    }

    ~HashTable(){
        for (int i = 0; i < size; i++) {
            Node* tmp = table[i];
            
            while(tmp)
            {
                Node* del  = tmp;
                tmp = tmp->next;
                delete del;
            }
            table[i] = nullptr;
        }
        delete[] table;
        table = nullptr;
    }
};

#endif