import nProgress from "nprogress";


nProgress.configure({
    easing: "ease",
    speed: 500,
    showSpinner: false,
    trickleSpeed: 200,
    minimum:0.3
})

export default nProgress;