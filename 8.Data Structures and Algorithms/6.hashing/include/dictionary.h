#ifndef DHASH_H
#define DHASH_H

#include <iostream>
#include <string>

class DictionaryNode {
    public:
    std::string key;
    std::string value;
    DictionaryNode* next;

    DictionaryNode(std::string key, std::string value)
    {
        this-> key = key;
        this-> value = value;
        next = nullptr; 
    }
};

class DictionaryHashTable {
    int size = 2;
    DictionaryNode** table;


    // int hashing(std::string key) {
    // }

    int hashByLength(std::string key)
    {
        return key.length() % size;
    }

    int hashByFirstChar(std::string key)
    {
        if (key.empty()) return 0;
        return static_cast<unsigned char>(key[0]) % size;
    }

    int hashByLec(std::string key)
    {
        unsigned long int hashValue = 0;
        for (unsigned char c : key) 
            hashValue = hashValue * 51 + c;
        return hashValue % size;        
    }
    
    DictionaryNode* searchData(std::string key) {
        int index = hashByLec(key);

        DictionaryNode* tmp = table[index];
        while(tmp) {
            if (tmp->key == key)
                return tmp;
            tmp = tmp-> next;
        }
        return nullptr;
    }

    public:
    
    DictionaryHashTable(int size) {
        this-> size = size;
        table = new DictionaryNode* [size];
        for (int i = 0; i < size; i++) {
            table[i] = nullptr;
        }
    }

    void insertData(std::string key, std::string value) {
        int index = hashByLec(key);

        DictionaryNode* oldnode = searchData(key);
        if (oldnode) {oldnode->value = value; return;};

        DictionaryNode* newNode = new DictionaryNode(key, value);
        if (!table[index]) {table[index] = newNode; return;}


        newNode-> next = table[index];
        table[index] = newNode;
    }

    void searchDataDisplay(std::string key) {
        DictionaryNode* found = searchData(key);
        if (found) std::cout << found-> value;
        else std::cout << "not Found" << std::endl; 
    }

    void displayData()
    {
        for (int i = 0; i < size; i++)
        {
            DictionaryNode* tmp = table[i];
            std::cout << "index " << i << ": ";

            while(tmp) {
                std::cout << tmp->key << ": " << tmp->value;
                tmp = tmp-> next;
            }
            std::cout << std::endl;
        }
    }

    ~DictionaryHashTable(){
        for (int i = 0; i < size; i++) {
            DictionaryNode* tmp = table[i];
            
            while(tmp)
            {
                DictionaryNode* del  = tmp;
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