import * as ftp from "basic-ftp";

async function run() {
    const client = new ftp.Client();
    client.ftp.verbose = true;
    try {
        console.log("Conectando ao FTP...");
        await client.access({
            host: process.env.FTP_HOST || "147.93.14.87",
            user: process.env.FTP_USER || "u786839041.paganicustomsite",
            password: process.env.FTP_PASSWORD || "1q2w3e4r@@@SK",
            port: 21,
            secure: false
        });
        
        const currentFolder = await client.pwd();
        console.log("Diretório inicial do FTP:", currentFolder);
        
        // 1. Limpar tudo no diretório atual recursivamente
        console.log("Limpando diretório atual de forma recursiva...");
        await client.clearWorkingDir();
        console.log("Diretório limpo com sucesso.");

        // 2. Fazer o upload dos arquivos da pasta 'out/' diretamente no diretório atual
        console.log("Fazendo upload da pasta local 'out/' para o diretório atual...");
        await client.uploadFromDir("out");
        console.log("Upload concluído com sucesso!");

        // 3. Listar os arquivos para verificação
        const finalItems = await client.list();
        console.log("Conteúdo final do diretório principal:", finalItems.map(f => f.name));

    } catch (e) {
        console.error("Erro no deploy:", e);
    } finally {
        client.close();
    }
}
run();
