/**
 * Fungsi untuk menampilkan hasil download
 * @param {string} result - Nama file yang didownload
 */
function showDownload(result) {
  console.log("Download selesai");
  console.log("Hasil Download: " + result);
}

/**
 * Fungsi untuk download file
 * @returns {Promise<string>}
 */
const download = () => {

  return new Promise((resolve, reject) => {
 
    setTimeout(() => {
      const result = "windows-10.exe";
      resolve(result);
    }, 3000);
  });
};
/**
 * Fungsi main untuk menjalankan proses download dan menampilkan hasil.
 */
const main = () => {
  console.log("Mulai download...");
  download().then((result) => {
    showDownload(result);
  });
};

main();
/**
 * TODO:
 * - Handle proses Asynchronous ke Promise atau Async Await.
 * - Refactor function ke ES6 Arrow Function
 */
