// document.querySelector("form").addEventListener("submit", function(e) {
//   e.preventDefault();

//   let query = document.getElementById("srch").value.trim().toLowerCase();
//   let resultsDiv = document.getElementById("search-results");

//   if (query === "") {
//     resultsDiv.innerHTML = "<p>⚠️ Please enter a search term.</p>";
//     return;
//   }

//   fetch("data.json")
//     .then(res => res.json())
//     .then(data => {
//       let results = [];

//       data.countries.forEach(country => {
//         // ✅ Agar country ka naam match kare toh sirf 2 cities add karo
//         if (country.name.toLowerCase().includes(query)) {
//           results.push(...country.cities.slice(0, 2));
//         } 
//         // ✅ Agar country match nahi karta toh cities check karo
//         else {
//           country.cities.forEach(city => {
//             if (city.name.toLowerCase().includes(query)) {
//               results.push(city);
//             }
//           });
//         }
//         // Temple search
// if (data.temples) {
//      data.temples.forEach(temple => {
//      if (temple.name.toLowerCase().includes(query)) {
//       results.push(temple);
//     }
//   });
//  }

// // Desert search
// if (data.beaches) {
//   data.beaches.forEach(beach => {
//     if (beach.name.toLowerCase().includes(query)) {
//       results.push(beach);
//     }
//   });
// }

//       });

//       // ✅ Duplicate remove karne ka tariqa (based on city name)
//       let uniqueResults = [];
//       let names = new Set();

//       results.forEach(item => {
//         if (!names.has(item.name)) {
//           uniqueResults.push(item);
//           names.add(item.name);
//         }
//       });
     
//       // Results show
//       if (uniqueResults.length > 0) {
//         resultsDiv.innerHTML = "";
//         uniqueResults.forEach(item => {
//           resultsDiv.innerHTML += `
//             <div class="card">
//               <img src="${item.imageUrl}" alt="${item.name}">
//               <div class="card-content">
//                 <h3>${item.name}</h3>
//                 <p>${item.description}</p>
//               </div>
//             </div>
//           `;
//         });
//       } else {
//         resultsDiv.innerHTML = "<p>❌ No results found!</p>";
//       }
//     })
//     .catch(err => {
//       resultsDiv.innerHTML = "<p>⚠️ Error loading data.json</p>";
//       console.error(err);
//     });
// });
document.querySelector("form").addEventListener("submit", function(e) {
  e.preventDefault();

  let query = document.getElementById("srch").value.trim().toLowerCase();
  let resultsDiv = document.getElementById("search-results");

  if (query === "") {
    resultsDiv.innerHTML = "<p>⚠️ Please enter a search term.</p>";
    return;
  }

  fetch("data.json")
    .then(res => res.json())
    .then(data => {
      let results = [];

      // ✅ Country aur city search
      data.countries.forEach(country => {
        if (country.name.toLowerCase().includes(query)) {
          results.push(...country.cities.slice(0, 2));
        } else {
          country.cities.forEach(city => {
            if (city.name.toLowerCase().includes(query)) {
              results.push(city);
            }
          });
        }
      });

      // ✅ Temples search
      if (query.includes("temple") || query.includes("temples")) {
        results.push(...data.temples);
      }

      // ✅ Beaches search
      if (query.includes("beach") || query.includes("beaches")) {
        results.push(...data.beaches);
      }

      // ✅ Duplicate remove
      let uniqueResults = [];
      let names = new Set();
      results.forEach(item => {
        if (!names.has(item.name)) {
          uniqueResults.push(item);
          names.add(item.name);
        }
      });

      // ✅ Show results
      if (uniqueResults.length > 0) {
        resultsDiv.innerHTML = "";
        uniqueResults.forEach(item => {
          resultsDiv.innerHTML += `
            <div class="card">
              <img src="${item.imageUrl}" alt="${item.name}">
              <div class="card-content">
                <h3>${item.name}</h3>
                <p>${item.description}</p>
              </div>
            </div>
          `;
        });
      } else {
        resultsDiv.innerHTML = "<p>❌ No results found!</p>";
      }
    })
    .catch(err => {
      resultsDiv.innerHTML = "<p>⚠️ Error loading data.json</p>";
      console.error(err);
    });
});