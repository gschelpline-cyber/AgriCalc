# AgriCalc

Five field calculators that run in a browser. Download **index.html**, open it locally, and enter your own values. No account, build, network connection or API key is required. The page does not transmit or store field data. Copy a result or print it to keep a record.

## Worked examples

| Calculator    | Example                                                                            | Result                                         |
| ------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------- |
| Fertilizer    | 2 ha × 60 kg nutrient/ha ÷ 46%                                                     | 260.87 kg of product, or six 50 kg bags to buy |
| Seed rate     | 25 plants/m², 200 g per thousand seeds, 90% germination and 95% survival over 2 ha | 116.96 kg                                      |
| Land area     | 1 acre                                                                             | 4,046.86 m²                                    |
| Plant spacing | 2 ha planted at 75 × 20 cm                                                         | 133,333 positions                              |
| Crop yield    | 6 tonnes harvested from 2 ha                                                       | 3 tonnes/ha                                    |

Expand **How it’s calculated** in any calculator to see its formula. The example inputs are illustrative. Check nutrient targets against local advice and soil tests. Match nutrient units to the product label, and never round the application rate up to whole bags. The seed calculator assumes pure seed and uses survival after germination. Plant counts assume rectangular spacing. Yield is reported at harvest moisture.

## Background reading

- [Penn State Extension on fertilizer calculations](https://extension.psu.edu/calculations-used-to-determine-the-amount-of-fertilizer-needed-to-treat-turf)
- [Penn State Extension on seed drill calibration](https://extension.psu.edu/calibration-of-grain-seed-drills)
- [Nebraska Extension planting worksheet](https://cropwatch.unl.edu/sites/unl.edu.ianr.extension.cropwatch/files/media/file/Planting-Worksheet-ANSWERS.pdf)

## Development

The application, styles and artwork are in index.html. For browser tests, install Node.js and Google Chrome, then run:

```sh
npm install --no-save --package-lock=false playwright@1.62.1
node test.cjs
```

The suite opens the local file with networking disabled. It checks example results, bag rounding, unit changes, invalid entries, resets and viewport widths from 320 to 1440 pixels. For another Playwright browser channel set CHROME_CHANNEL.

For a formula change, include a worked example, the source of the formula and a regression test. Please omit personal information and private field records from issues.

## License

[MIT](LICENSE)
