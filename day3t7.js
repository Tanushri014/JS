function downloadFile() {

    return new Promise((resolve, reject) => {

        console.log("Downloading...");

        setTimeout(() => {

            let downloadSuccess = true;

            if (downloadSuccess) {
                resolve("Download Complete");
            } 
            else {
                reject("Download Failed");
            }

        }, 3000);

    });
}

// Handling Promise

downloadFile()

.then((result) => {
    console.log(result);
})

.catch((error) => {
    console.log(error);
})

.finally(() => {
    console.log("Download process finished.");
});