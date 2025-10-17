#include <iostream>
#include <vector>
#include <climits> // For INT_MIN

using namespace std;

// Function to find the maximum element in an array
int findMax(const vector<int>& arr) {
    if (arr.empty()) {
        cout << "Array is empty!" << endl;
        return INT_MIN; // Return minimum integer value to indicate error
    }

    int maxElement = arr[0]; // Assume first element is max
    for (size_t i = 1; i < arr.size(); ++i) {
        if (arr[i] > maxElement) {
            maxElement = arr[i];
        }
    }
    return maxElement;
}

int main() {
    // Example usage
    vector<int> arr = {3, 5, 7, 2, 8, 1};
    int maxVal = findMax(arr);
    if (maxVal != INT_MIN) {
        cout << "The maximum element in the array is: " << maxVal << endl;
    }

    // Test with empty array
    vector<int> emptyArr;
    findMax(emptyArr);

    return 0;
}
