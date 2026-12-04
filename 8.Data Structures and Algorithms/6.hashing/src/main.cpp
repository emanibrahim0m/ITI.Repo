#include <iostream>
#include <string>
#include "../include/hash.h"
#include "../include/dictionary.h"

int main()
{
    HashTable myTable(4);
    DictionaryHashTable myDictionary(4);

    myTable.insertData(78);
    myTable.insertData(50);
    myTable.insertData(5);

    std::cout << myTable.searchData(15) << std::endl;

    myTable.displayData();

    myDictionary.insertData("hello", "Bye");
    myDictionary.insertData("name", "kk");
    myDictionary.insertData("name", "eman");
    myDictionary.searchDataDisplay("hello");
    myDictionary.displayData();
}