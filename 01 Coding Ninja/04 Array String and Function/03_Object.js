/**--------- object decleration -----------*/
const studentDetails = {
  studentName: 'Rohan Sharma',
  age: 20,
  cource: 'BCA',
  batch: '2019-2022',
  contact: 8943563425, 
  show: function(){
    return 'This is a student details section';
  }
} 

console.log(studentDetails);
console.log(studentDetails.studentName);
console.log(studentDetails.contact);
console.log(studentDetails.show());