// script.js
var cvIsReady = false;
var model = null;
var modelJsonFile = null;
var modelWeightsFiles = null;

// Edit mode states
var isAdding = false;
var isDeleting = false;
var startPoint = null;

// Global state variables
var lastBubbleCount = 0;
var lastLargeBubbles = 0;
var lastMediumBubbles = 0;
var lastSmallBubbles = 0;
var processedBubbles = [];
var processingHistory = [];
