export default {
  "id": "AUR-001-v1",
  "version": 1,
  "assetId": "AUR-001",
  "configuration": "KIT-EV-01 / r2",
  "recipe": "thermal-v2",
  "coefficients": [
    -0.00004514424835387956,
    0.044991471315770505,
    -0.0007499313203001006,
    -0.0007956356108366539
  ],
  "trainedAt": "2026-11-11T17:10:34.463Z",
  "source": "synthetic",
  "sessions": 60,
  "trainingSessions": [
    "AUR-001-session-1",
    "AUR-001-session-2",
    "AUR-001-session-3",
    "AUR-001-session-4",
    "AUR-001-session-5",
    "AUR-001-session-6",
    "AUR-001-session-7",
    "AUR-001-session-8",
    "AUR-001-session-9",
    "AUR-001-session-10",
    "AUR-001-session-11",
    "AUR-001-session-12",
    "AUR-001-session-13",
    "AUR-001-session-14",
    "AUR-001-session-15",
    "AUR-001-session-16",
    "AUR-001-session-17",
    "AUR-001-session-18",
    "AUR-001-session-19",
    "AUR-001-session-20",
    "AUR-001-session-21",
    "AUR-001-session-22",
    "AUR-001-session-23",
    "AUR-001-session-24",
    "AUR-001-session-25",
    "AUR-001-session-26",
    "AUR-001-session-27",
    "AUR-001-session-28",
    "AUR-001-session-29",
    "AUR-001-session-30",
    "AUR-001-session-31",
    "AUR-001-session-32",
    "AUR-001-session-33",
    "AUR-001-session-34",
    "AUR-001-session-35",
    "AUR-001-session-36",
    "AUR-001-session-37",
    "AUR-001-session-38",
    "AUR-001-session-39",
    "AUR-001-session-40",
    "AUR-001-session-41",
    "AUR-001-session-42"
  ],
  "testSessions": [
    "AUR-001-session-43",
    "AUR-001-session-44",
    "AUR-001-session-45",
    "AUR-001-session-46",
    "AUR-001-session-47",
    "AUR-001-session-48",
    "AUR-001-session-49",
    "AUR-001-session-50",
    "AUR-001-session-51",
    "AUR-001-session-52",
    "AUR-001-session-53",
    "AUR-001-session-54",
    "AUR-001-session-55",
    "AUR-001-session-56",
    "AUR-001-session-57",
    "AUR-001-session-58",
    "AUR-001-session-59",
    "AUR-001-session-60"
  ],
  "from": "2026-09-12T00:00:00.000Z",
  "to": "2026-11-10T00:00:00.000Z",
  "validRange": {
    "flow": [
      1.5,
      6
    ],
    "load": [
      0.8,
      4
    ],
    "ambient": [
      19,
      34
    ],
    "inlet": [
      21,
      40
    ],
    "temperature": [
      25,
      60
    ]
  },
  "horizon": 5,
  "mae": 0.013710478176547816,
  "baselineMae": 1.1594173584702616,
  "passed": true,
  "reason": "Passed chronological holdout and baseline checks."
};