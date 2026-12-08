#include<iostream>
#include<string> 
using namespace std;
bool isPalin(string str, int start , int end){
    if(start>=end)
    return true;
    if(str[start]!=str[end])
    return false;
return isPalin(str,start+1,end-1);
}
int main(){
    string str;
    cout<<"enter string";
    cin>>str;
    if(isPalin(str,0,str.length()-1))
    cout<<"Palindrome";
else
cout<<"Nota Palindrome";
return 0;


}