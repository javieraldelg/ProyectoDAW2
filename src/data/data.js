import fs from "fs";

const saveToJSON = (data, file) => {
    fs.writeFileSync(
        `./src/data/${file}.json`,
        JSON.stringify(data, null, 2),
        {
            encoding: "utf-8",
        }
    );
};

export default saveToJSON;