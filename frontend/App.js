// Initialize Angular App
var app = angular.module("marnApp", []);

// Main Controller
app.controller("MainController", function ($scope, $http, $timeout, $document) 
{
    // Initial States
    $scope.message = "";
    $scope.loading = false;
    $scope.error = false;
    $scope.toast = "";
    $scope.toastVisible = false;

    // 🔥 Inject Spinner CSS dynamically (advanced trick)
    var style = document.createElement("style");
    style.innerHTML = `
        .spinner {
            border: 4px solid rgba(255,255,255,0.2);
            border-top: 4px solid #fff;
            border-radius: 50%;
            width: 25px;
            height: 25px;
            animation: spin 1s linear infinite;
            margin: 10px auto;
        }

        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }

        .toast {
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: #333;
            color: #fff;
            padding: 12px 20px;
            border-radius: 8px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.3);
            opacity: 0;
            transform: translateY(20px);
            transition: all 0.3s ease;
        }

        .toast.show {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(style);

    // Show Toast Function
    $scope.showToast = function (msg) {
        $scope.toast = msg;
        $scope.toastVisible = true;

        $timeout(function () {
            $scope.toastVisible = false;
        }, 2000);
    };

    // Function to fetch message
    $scope.getMessage = function () {

        $scope.loading = true;
        $scope.error = false;
        $scope.message = "";

        $http.get("http://localhost:5000/test")
            .then(function (response) {

                $timeout(function () {
                    $scope.message = response.data.message;
                    $scope.loading = false;

                    // Success Toast
                    $scope.showToast("✅ Message Loaded Successfully");

                }, 500);

            })
            .catch(function (error) {

                $scope.loading = false;
                $scope.error = true;
                $scope.message = "⚠️ Failed to fetch message";

                // Error Toast
                $scope.showToast("❌ API Error");

                console.error("API Error:", error);
            });
    };

});
