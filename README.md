# Carry Bit Adder Lab

Step through binary addition to inspect carry bits, unsigned wraparound, and signed overflow.

[Open the browser app](https://surfingcoder.com/apps/carry-bit-adder-lab/)

![Browser capture of the working app](docs/demo.webp)

Enter each operand as the unsigned decimal value of its bit pattern. Next bit reveals one column starting with the least significant bit. When the register is complete, the inspector reports carry-out and signed overflow separately. A leading one in two’s complement has negative weight.

## Run locally

Enable **Carry-in of 1** to model the incoming carry from a less significant register. The lanes show it at bit zero so you can compare unsigned wraparound and two's-complement overflow.

From the repository root, run `python -m http.server 8000` and open [localhost:8000](http://localhost:8000/). All inputs are processed in the browser.

## Verify

Run `node --test` with Node.js 22 or newer.

## Explore Unsigned result after wrapping

Watch the result drop when the sum crosses the selected bit width. Toggle carry-in to shift that boundary. Choose a row below the workspace to apply its setting to the main diagram. The chart samples Second operand while holding other settings fixed. The current value appears above the bars even between sampled rows. A dash indicates an unavailable result.

![Interactive parameter study](docs/study.webp)
