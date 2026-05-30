function showLove() {

    document.getElementById("loveContainer").style.display = "block";

    setTimeout(() => {
        document.getElementById("speechBubble").classList.add("show");
    }, 500);

}