import * as HSK1DataSrc from "../assets/data/hsk1.json";
import * as HSK2DataSrc from "../assets/data/hsk2.json";
import * as HSK3DataSrc from "../assets/data/hsk3.json";
import * as HSK4DataSrc from "../assets/data/hsk4.json";
import * as HSK5DataSrc from "../assets/data/hsk5.json";
import * as HSK6DataSrc from "../assets/data/hsk6.json";

export const defaultLevel = "hsk1-1";

export const levelBreakDownList = {
  "hsk1-1": { src: HSK1DataSrc, startIndex: 1, endIndex: 170 },
  "hsk1-2": { src: HSK1DataSrc, startIndex: 171, endIndex: 340 },
  "hsk1-3": { src: HSK1DataSrc, startIndex: 341, endIndex: 500 },
  "hsk2-1": { src: HSK2DataSrc, startIndex: 1, endIndex: 155 },
  "hsk2-2": { src: HSK2DataSrc, startIndex: 156, endIndex: 310 },
  "hsk2-3": { src: HSK2DataSrc, startIndex: 311, endIndex: 465 },
  "hsk2-4": { src: HSK2DataSrc, startIndex: 466, endIndex: 619 },
  "hsk2-5": { src: HSK2DataSrc, startIndex: 620, endIndex: 772 },
  "hsk3-1": { src: HSK3DataSrc, startIndex: 1, endIndex: 163 },
  "hsk3-2": { src: HSK3DataSrc, startIndex: 164, endIndex: 325 },
  "hsk3-3": { src: HSK3DataSrc, startIndex: 326, endIndex: 487 },
  "hsk3-4": { src: HSK3DataSrc, startIndex: 488, endIndex: 649 },
  "hsk3-5": { src: HSK3DataSrc, startIndex: 650, endIndex: 811 },
  "hsk3-6": { src: HSK3DataSrc, startIndex: 812, endIndex: 973 },
  "hsk4-1": { src: HSK4DataSrc, startIndex: 1, endIndex: 167 },
  "hsk4-2": { src: HSK4DataSrc, startIndex: 168, endIndex: 334 },
  "hsk4-3": { src: HSK4DataSrc, startIndex: 335, endIndex: 501 },
  "hsk4-4": { src: HSK4DataSrc, startIndex: 502, endIndex: 668 },
  "hsk4-5": { src: HSK4DataSrc, startIndex: 669, endIndex: 834 },
  "hsk4-6": { src: HSK4DataSrc, startIndex: 835, endIndex: 1000 },
  "hsk5-1": { src: HSK5DataSrc, startIndex: 1, endIndex: 153 },
  "hsk5-2": { src: HSK5DataSrc, startIndex: 154, endIndex: 306 },
  "hsk5-3": { src: HSK5DataSrc, startIndex: 307, endIndex: 459 },
  "hsk5-4": { src: HSK5DataSrc, startIndex: 460, endIndex: 612 },
  "hsk5-5": { src: HSK5DataSrc, startIndex: 613, endIndex: 765 },
  "hsk5-6": { src: HSK5DataSrc, startIndex: 766, endIndex: 918 },
  "hsk5-7": { src: HSK5DataSrc, startIndex: 919, endIndex: 1071 },
  "hsk6-1": { src: HSK6DataSrc, startIndex: 1, endIndex: 163 },
  "hsk6-2": { src: HSK6DataSrc, startIndex: 164, endIndex: 326 },
  "hsk6-3": { src: HSK6DataSrc, startIndex: 327, endIndex: 489 },
  "hsk6-4": { src: HSK6DataSrc, startIndex: 490, endIndex: 652 },
  "hsk6-5": { src: HSK6DataSrc, startIndex: 653, endIndex: 815 },
  "hsk6-6": { src: HSK6DataSrc, startIndex: 816, endIndex: 978 },
  "hsk6-7": { src: HSK6DataSrc, startIndex: 979, endIndex: 1140 },
};
