const url = "https://api.dictionaryapi.dev/api/v2/entries/en/";
const result = document.getElementById("result");
const btn = document.getElementById("search-btn");

btn.addEventListener("click", () => {
  let inpWord = document.getElementById("inp-word").value;
  fetch(`${url}${inpWord}`)
    .then((res) => res.json())
    .then((eachData) => {
      console.log(eachData);
      result.innerHTML = `<div class="word">
        <h3>${inpWord}</h3>
      </div>
      <div class="details">
        <p>${eachData[0].meanings[0].partOfSpeech}</p>
        <p>/${eachData[0].phonetic}/</p>
      </div>
      <p class="word-meaning">
      ${eachData[0].meanings[0].definitions[0].definition}</p>
      <p class="word-example">${eachData[0].meanings[0].definitions[0].example || ""}</p>`;
    }).catch(()=>{
      result.innerHTML=`<h3 class="error">Couldn't Find The Word`
    })
});
