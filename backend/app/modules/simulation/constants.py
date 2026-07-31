SIMULATIONS = {

    "solar_storm": {

        "communication_loss": 72,

        "gps_accuracy_loss": 61,

        "affected_satellites": 18,

        "recovery": 14,

        "risk": 92,

        "systems": [

            "GPS",

            "Communication",

            "Weather",

            "Power Grid"

        ],

        "recommendation":

        "Switch to backup communication satellites."

    },

    "collision": {

        "communication_loss": 28,

        "gps_accuracy_loss": 11,

        "affected_satellites": 2,

        "recovery": 32,

        "risk": 81,

        "systems": [

            "Orbital Traffic",

            "Communication"

        ],

        "recommendation":

        "Perform emergency orbital maneuver."

    },

    "space_debris": {

        "communication_loss": 12,

        "gps_accuracy_loss": 5,

        "affected_satellites": 4,

        "recovery": 8,

        "risk": 63,

        "systems": [

            "Satellite Health"

        ],

        "recommendation":

        "Increase debris avoidance monitoring."

    }

}