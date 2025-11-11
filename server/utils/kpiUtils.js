exports.calcCAGR = (startValue, endValue, years) => {
if (years <= 0 || startValue <= 0) return 0;
return Math.pow(endValue / startValue, 1 / years) - 1;
};