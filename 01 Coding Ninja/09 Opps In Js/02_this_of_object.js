/*********** this of object **********/
const movie = {
  title: 'The Avengers',
  year: 2012,
  genre: "Action, Sci-Fi, Thriller",
  cast: ["Robert Doweny Jr.", " Chris Evans"],
  getDetails(){
   console.log(`
   Title: ${this.title} 
   Year: ${this.year}
   Genre: ${this.genre}
   Cast: ${
    this.cast}`);
  },
  getMovieDetails(details){
     console.log(this[details]);
  }
}

console.log(movie.title); // The Avengers
console.log(movie.cast); // [ 'Robert Doweny Jr.', 'Chris Evans' ]
movie.getDetails() // Title: The Avengers 
                  // Year: 2012 
                 // Genre: Action, Sci-Fi, Thriller 
                // Cast: Robert Doweny Jr.,Chris Evans

const details = 'year'
movie.getMovieDetails(details)  // 2012 

// Example :
const studentDetails1 = {
  name: 'Rohan Sharma',
  cource: 'BCA',
  Batch: '2022-2025',
  getdetails(){
    console.log(`
    Name: ${this.name}
    Cource: ${this.cource}
    Batch: ${this.Batch}
    `);
  }
}
studentDetails1.getdetails()

const studentDetails2 = {
  name: 'Mohit Gupta',
  cource: 'B-tech',
  Batch: '2022-2026',
  getdetails(){
    console.log(`
    Name: ${this.name}
    Cource: ${this.cource}
    Batch: ${this.Batch}
    `);
  }
}
studentDetails2.getdetails()