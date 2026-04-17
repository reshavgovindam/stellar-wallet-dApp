const reportWebVitals = (callback) => {
if (typeof callback !== "function") return;

import("web-vitals").then((metrics) => {
Object.values(metrics).forEach((fn) => fn(callback));
});
};

export default reportWebVitals;
