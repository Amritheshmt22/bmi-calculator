"use strict";

// Gauge scale runs from 15 to 40 BMI units.
var GAUGE_MIN = 15;
var GAUGE_MAX = 40;

function computeBMI(heightCm, weightKg) {
  var heightM = heightCm / 100;
  return weightKg / (heightM * heightM);
}

function classifyBMI(bmi) {
  if (bmi < 18.5) return { label: "Underweight", cls: "cat-under" };
  if (bmi < 25) return { label: "Normal weight", cls: "cat-normal" };
  if (bmi < 30) return { label: "Overweight", cls: "cat-over" };
  return { label: "Obese", cls: "cat-obese" };
}

function healthyRange(heightCm) {
  var heightM = heightCm / 100;
  var low = 18.5 * heightM * heightM;
  var high = 24.9 * heightM * heightM;
  return { low: low, high: high };
}

function gaugePercent(bmi) {
  var clamped = Math.min(Math.max(bmi, GAUGE_MIN), GAUGE_MAX);
  return ((clamped - GAUGE_MIN) / (GAUGE_MAX - GAUGE_MIN)) * 100;
}

function isBrowser() {
  return typeof document !== "undefined" && typeof window !== "undefined";
}

if (isBrowser()) {
  document.addEventListener("DOMContentLoaded", function () {
    var form = document.getElementById("bmi-form");
    var heightInput = document.getElementById("height");
    var weightInput = document.getElementById("weight");
    var clearBtn = document.getElementById("clear-btn");
    var errorEl = document.getElementById("error");
    var resultEl = document.getElementById("result");
    var bmiNumber = document.getElementById("bmi-number");
    var bmiCategory = document.getElementById("bmi-category");
    var marker = document.getElementById("gauge-marker");
    var rangeEl = document.getElementById("healthy-range");

    function showError(msg) {
      errorEl.textContent = msg;
      errorEl.hidden = false;
      resultEl.hidden = true;
    }

    function clearError() {
      errorEl.textContent = "";
      errorEl.hidden = true;
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var height = parseFloat(heightInput.value);
      var weight = parseFloat(weightInput.value);

      if (!isFinite(height) || !isFinite(weight)) {
        showError("Please enter both height and weight as numbers.");
        return;
      }
      if (height < 50 || height > 272) {
        showError("Height must be between 50 and 272 cm.");
        return;
      }
      if (weight < 2 || weight > 635) {
        showError("Weight must be between 2 and 635 kg.");
        return;
      }

      clearError();
      var bmi = computeBMI(height, weight);
      var cat = classifyBMI(bmi);
      var range = healthyRange(height);

      bmiNumber.textContent = bmi.toFixed(1);
      bmiCategory.textContent = cat.label;
      bmiCategory.className = "category " + cat.cls;
      marker.style.left = gaugePercent(bmi) + "%";
      rangeEl.textContent =
        "Healthy weight for " + height + " cm: " +
        range.low.toFixed(1) + " - " + range.high.toFixed(1) + " kg";
      resultEl.hidden = false;
    });

    clearBtn.addEventListener("click", function () {
      heightInput.value = "";
      weightInput.value = "";
      clearError();
      resultEl.hidden = true;
      heightInput.focus();
    });
  });
}
