

const periodic_table = document.getElementById("periodic-table")

// This big function makes an element for the periodic table.
// It is very complicated, and even I have trouble understanding what I wrote
// So I put those comments.

function make_element(element) {
    var element_div = document.createElement("div") // Create "First Div"
    element_div.classList.add("element")            // add element class to that Div
    if (element.l === "y") {                        // Check to see if you can lick the element
        element_div.classList.add("yes-lick")
    } else if (element.l === "n") {
        element_div.classList.add("no-lick")
    } else if (element.l === "d") {
        element_div.classList.add("death-lick")
    } else if (element.l === "r") {
        element_div.classList.add("radioactive-lick")
    } else if (element.l === "u") {
        element_div.classList.add("unknown-lick")
    }
    var element_row = document.createElement("div")  // Create "Second Div"
    element_row.classList.add("element-row")         // Add the class to that row
    var elementNumber = document.createElement("p")  // Create "paragraph 1"
    elementNumber.textContent = element.element      // Add text to "paragraph 1"
    //  var atomicNumber = document.createElement("p")   // Create "Paragraph 2"
    // atomicNumber.textContent = "1" // TODO: GET ACTUAL NUMBER
    element_row.appendChild(elementNumber)           // Append "paragraph 1" to "Second Div"
    //element_row.appendChild(atomicNumber)            // Append "paragraph 2" to "second Div"

    var element_symbol = document.createElement("p") // Create "Paragraph 3"
    element_symbol.classList.add("atomic-symbol")    // This is the letter
    element_symbol.textContent = element.symbol // TODO: GET ACTUAL SYMBOLS

    var element_name = document.createElement("p")   // Create "Paragraph 4"
    element_name.classList.add("atomic-name")        // This is the name
    element_name.textContent = element.name

    element_div.appendChild(element_row)             // Append "Second Div" to "First Div"
    element_div.appendChild(element_symbol)          // Append "Paragraph 3" to "First Div"
    element_div.appendChild(element_name)            // Append "Paragraph 4" to "First Div"



    element_div.addEventListener('click', () => {
        var lick_description = document.createElement("div")
        var lick_desc_title = document.createElement("p")
        var lick_desc_text = document.createElement("p")
        var click_to_exit = document.createElement("p")

        lick_desc_title.textContent = element.lick
        lick_desc_text.textContent = element.description
        click_to_exit.textContent = "(click anywhere to exit)"
        lick_description.classList.add("desc")
        lick_desc_title.classList.add("description_title")
        lick_desc_text.classList.add("description_text")
        click_to_exit.classList.add("click_to_exit")
        lick_description.appendChild(lick_desc_title)
        lick_description.appendChild(lick_desc_text)
        element_div.appendChild(lick_description)
        document.addEventListener("mousedown", (event) => {
            lick_description.classList.add("hidden")
        })
    });

    return element_div;
}



async function get_elements() {
    const response = await fetch("./lickit.json");
    const result = await response.json();
    // PERIODIC TABLE OUTLINE //
    // -- Key: --
    // 0 = ELement-wide space
    // 1 = Element
    // 2 = Little Gap
    outline = [
        [1, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
        [1, 1, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1],
        [1, 1, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 2, 3, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1], // The 3 here is to trigger a bottom row before continuing
        [1, 1, 1, 2, 3, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]  // The 4 here is to trigger a bottom row before continuing
    ]

    bottom_row_outline = [0, 0, 0, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]

    var bottom_section = document.createElement("div")

    var rowNum = 1;
    var eleNum = 1;
    outline.forEach((row) => {
        console.log(row)
        var rowDiv = document.createElement("div")
        var element = result.find(element2 => element2.element === String(eleNum));

        rowDiv.classList.add("row")
        rowDiv.id = `row${rowNum}`;
        row.forEach((column) => {
            //console.log(eleNum)
            if (column === 1) {
                var element = result.find(element2 => element2.element === String(eleNum));

                rowDiv.appendChild(make_element(element))

                eleNum++
            } else if (column === 0) {
                var blank_space = document.createElement("div");
                blank_space.classList.add("big-space")
                rowDiv.appendChild(blank_space)
            } else if (column === 2) {
                var little_space = document.createElement("div")
                little_space.classList.add("little-space")
                rowDiv.appendChild(little_space)
            } else if (column === 3) {
                console.log("SECTION TRIGGERED!")
                var bottomDiv = document.createElement("div")
                bottomDiv.classList.add("row")

                bottom_row_outline.forEach((bottomcolumn) => {
                    if (bottomcolumn === 1) {
                        var element = result.find(element2 => element2.element === String(eleNum));

                        bottomDiv.appendChild(make_element(element))

                        eleNum++
                        console.log("NICE LITTLE THING")
                    } else if (bottomcolumn === 0) {
                        var blank_space = document.createElement("div");
                        blank_space.classList.add("big-space")
                        bottomDiv.appendChild(blank_space)
                    } else if (bottomcolumn === 2) {
                        var little_space = document.createElement("div")
                        little_space.classList.add("little-space")
                        bottomDiv.appendChild(little_space)
                    }
                });
                bottom_section.appendChild(bottomDiv)
            }


        });
        rowNum++
        periodic_table.append(rowDiv)
    });
    // Space between the main table and that section below it.

    var spacer = document.createElement("div");
    spacer.classList.add("row");
    var spacer_element = document.createElement("div");
    spacer_element.classList.add("inbetween-space")
    spacer.appendChild(spacer_element)
    periodic_table.appendChild(spacer);
    periodic_table.appendChild(bottom_section)


}

get_elements()




// This code added the symbols to the main JSON using a 3rd-Party API. //


// function saveFile(content, fileName, contentType) {
//   const blob = new Blob([content], { type: contentType });
  
//   const url = URL.createObjectURL(blob);
  
//   const a = document.createElement("a");
//   a.href = url;
//   a.download = fileName; 
  
//   document.body.appendChild(a);
//   a.click();
  
//   document.body.removeChild(a);
//   URL.revokeObjectURL(url);
// }


// async function update_json() {
//     const response = await fetch("./lickit.json");
//     const result = await response.json();

//     const elements_api = await fetch("./periodic-table-elements.json")
//     const elements_result = await elements_api.json();
//     console.log(elements_result)

//     result.forEach((item) => {
//         console.log(parseInt(item.element, 10))
//         item.symbol = elements_result[parseInt(item.element, 10)-1].symbol
//         console.log(elements_result[parseInt(item.element, 10)-1].symbol)
//     })
//     console.log(result)
//      saveFile(JSON.stringify(result), "lickitwithsymbols.json", "application/json")
// }

// update_json()

