// Array data of caps, populated on page load
let all_capData = [];
let disable_images = false; // Initially

function dateFormat(num){
    // Sentinel
    if(num == -1){
        return "2019 &ndash; 2025?"
    }

    const months = ["Jan", "Feb", "Mar", "Apr",
                    "May", "Jun", "Jul", "Aug",
                    "Sep", "Oct", "Nov", "Dec"];
    // Year
    if(num < 9999){
        return num.toString()
    }

    // Year + month
    if(num < 999999){
        month = num % 100;
        year = Math.floor((num - month)/100);

        return (months[month - 1] + " " + year.toString());
    }

    // Year + month + day
    day = num % 100;    num = Math.floor((num - day)/100);
    month = num % 100;  num = Math.floor((num - month)/100);
    year = num.toString();
    return (months[month - 1] + " " + day + ", " + year)
}

// Fills in data for the thumbnails using search query
function fillInData(){

    // The query
    var q = document.getElementById("search-query").value;
    q = q.toLowerCase();
    
    key_terms = q.split(" ");
    
    // Fills in the thumbnails for the slideshows
    var content = document.getElementById("cap_thumbnails");
    content.innerHTML = "";

    data = cap_sieve(key_terms);
    for(var i = 0; i < data.length; i++){
        content.innerHTML += `
            <div class="cap-thumbnails" style="background-color:var(--card-background)">
                <!-- Image thumbnail -->
                <div class="cap-thumbnails-img-container" width="225px" height="150px">
                    ${
                        disable_images ? ``
                        : `<img style="transform-origin: 0 0; transform: scale(${data[i].scale}) translate(-${data[i].translate[0]}%, -${data[i].translate[1]}%)" decoding="async" loading="lazy" src="images/caps/${data[i].image}">`
                    }
                </div>

                <div class="cap-thumbnails-text">
                    <div style="position: absolute; top: 157px; left: 0; z-index: 1">
                        <p>${data[i].desc}</p>
                    </div>
                    <div style="position: absolute; bottom: 7px; right: 0; z-index: 1">
                        <p style="font-size: 12px">${dateFormat(data[i].date)}</p>
                    </div>

                    <div style="position: absolute; top: 0; left: 0; background-color: var(--bg-color); width: 22%; z-index: 1">
                        <p style="margin: 0; padding: 0;text-align: center"><strong>#${data[i].id}</strong></p>
                    </div>
                </div>
            </div>
        `
    }

    // No matches
    if(content.innerHTML == ""){
        content.innerHTML = `
            <div style="display:flex; flex-wrap: wrap; margin: 0 auto; margin-top: 50px; text-align: center">
                <h2 style="width: 100%; color:var(--reddish)"><strong>No matches</strong></h2>
                <p style="width: 100%;">Try updating your query</p>
            </div>
        `
    }
}

// Sieves capData for what to display
// @param keys - key terms as array of Strings
function cap_sieve(keys){
    let curr_capData = [];

    for(var i = 0; i < all_capData.length; i++){
        let add_cap = true;
        for(var j = 0; j < keys.length; j++){
            if(all_capData[i].tags.toLowerCase().indexOf(keys[j]) == -1){
                add_cap = false;
                continue;
            }
        }

        if(add_cap){
            curr_capData.push(all_capData[i])
        }
    }

    return curr_capData;
}


/**
 * Get cap data & display initial
 * Called on initial page load.
 */
function updateRandomPage(){
    readData('./data/randomData.json')
        .then(res => res.json())
        .then((obj) => {
            // 'obj' contains the project data in JSON format.
            // IMPORTANT: need to set the global variable so that it can be used in other functions.
            all_capData = obj["Caps"]
        })
        .then(() => {
            // Disable images if necessary (checkbox option)
            const checkbox = document.getElementById('disable-cap-images');
            checkbox.addEventListener('change', (event) => {
                if(event.target.checked){
                    disable_images = true;
                } else{
                    disable_images = false;
                }

                fillInData()
            })

            fillInData();
            document.getElementById('unique-caps-num').innerHTML = all_capData.length;
        })
        .catch((err) => {
            console.log(`Error in updateRandomPage(): ${err}`);
        });
}

updateRandomPage();

// 1. Load data from JSON
// 2. Display data using above
// 3. Style harder