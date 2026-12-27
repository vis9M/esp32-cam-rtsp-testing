# ESP32-CAM RTSP Performance Testing

This project was carried out as part of a Bachelor of Engineering thesis in Information Technology, majoring in Smart IoT Systems, at Metropolia University of Applied Sciences in collaboration with the AIoT Garage.

The objective of the project was to investigate how the simultaneous operation of multiple ESP32-CAM devices affects the performance of an RTSP-based video streaming system.

Two ESP32-CAM devices were integrated with the go2rtc streaming application, and their performance was evaluated under independent and simultaneous streaming conditions.

The performance evaluation focused on four metrics:

- Received frame rate (FPS)
- Estimated end-to-end latency
- JPEG payload data rate
- Frame arrival stability

This repository documents the hardware setup, firmware configuration, implementation process, troubleshooting, experimental methodology and performance evaluation. It is intended to support reproducibility and future development within the AIoT Garage.

## Hardware

| Component | Quantity | Specifications |
|---|---:|---|
| ESP32-CAM | 2 | Dual-core ESP32, 240 MHz, 4 MB PSRAM, 4 MB flash |
| OV2640 camera | 2 | 2 MP CMOS image sensor |
| ESP32-CAM-MB | 2 | USB programming and development board |


![ESP32-CAM hardware](docs/images/IMG_3832.jpeg)

*ESP32-CAM hardware used in the project.*


## Development Setup

### Firmware Development

- Arduino IDE 2.3.10
- ESP32 board package by Espressif Systems
- Visual Studio Code
- PlatformIO extension
- Board configuration: AI Thinker ESP32-CAM
- PlatformIO environment: `esp32cam_ai_thinker`
- Serial baud rate: 115200
- Camera model: OV2640

### Streaming Environment

- RTSP firmware: [ESP32CAM-RTSP](https://github.com/rzeldent/esp32cam-rtsp)
- Streaming application: [go2rtc](https://github.com/AlexxIT/go2rtc)
- go2rtc version: 1.9.14
- VLC Media Player
- Google Chrome
- Wi-Fi: 2.4 GHz

### Performance Evaluation

- JavaScript-based measurement script
- Google Chrome Developer Tools
- Microsoft Excel
- Digital stopwatch


## Progress

### Stage 1 - Basic camera setup
- [x] Install development environment
- [x] Connect ESP32-CAM
- [x] Upload test firmware
- [x] Connect ESP32-CAM to Wi-Fi
- [x] Get IP address
- [x] View camera stream in browser

### Stage 2 - RTSP
- [x] Connect one camera to RTSP system
- [x] View stream using RTSP client

### Stage 3 - Multiple cameras
- [x] Configure second ESP32-CAM
- [x] Stream from two ESP32-CAM devices simultaneously
- [x] Connect cameras to AIoT Garage network
- [x] Integrate camera streams with go2rtc


### Stage 4 - Performance testing

- [x] Define experimental configurations
- [x] Develop measurement script
- [x] Conduct preliminary experiments
- [x] Conduct formal performance experiments
- [x] Measure received frame rate (FPS)
- [x] Estimate end-to-end latency
- [x] Measure JPEG payload data rate
- [x] Evaluate frame arrival stability
- [x] Analyse experimental data
- [x] Visualise and compare results
- [x] Document findings and limitations


## Basic Camera Test

The ESP32-CAM was first tested using a simple Arduino sketch to verify that firmware could be uploaded and serial communication was working. The sketch is available in `firmware/basic_test/basic_test.ino`.

After restarting the ESP32, the Serial Monitor at 115200 baud displayed: 

`ESP32 is working!`

After the initial test, the `CameraWebServer` example included with the ESP32 Arduino package was used to test the OV2640 camera and Wi-Fi connectivity.

The ESP32-CAM was configured using the `CAMERA_MODEL_AI_THINKER` camera configuration and connected to a 2.4 GHz Wi-Fi network.

After successfully connecting to the network, the ESP32-CAM received a local IP address. The camera web interface was accessed from the laptop connected to the same network. 

Live video from the OV2640 camera was successfully viewed in the browser. This confirmed that the ESP32-CAM, OV2640 camera, Wi-Fi connection and video streaming were functioning correctly before beginning RTSP testing.

![ESP32-CAM live video stream](docs/images/camera_webserver_livestream.png)

*Figure 1. Live video from the OV2640 camera displayed through the ESP32
CameraWebServer interface.*


## RTSP Setup and Test

After confirming that the ESP32-CAM, OV2640 camera and Wi-Fi connection were working, RTSP streaming was tested using the open-source [ESP32CAM-RTSP](https://github.com/rzeldent/esp32cam-rtsp) project.

Visual Studio Code with the PlatformIO extension was used to build and upload the RTSP firmware. The PlatformIO environment `esp32cam_ai_thinker` was selected for the ESP32-CAM.

The firmware was successfully built and uploaded to the ESP32-CAM.

After restarting the ESP32-CAM, the firmware created its own Wi-Fi access point:

`ESP32CAM-RTSP-780668f9d108`

The access point could then be found from the available Wi-Fi networks on the laptop.

![ESP32CAM-RTSP Wi-Fi access point](docs/images/rtsp_access_point.png)

*Figure 2. ESP32CAM-RTSP access point visible in the available Wi-Fi networks.*

The laptop was then connected to the ESP32-CAM access point and the configuration page was opened at:

`http://192.168.4.1`

![ESP32CAM-RTSP status page](docs/images/rtsp_status_page.png)

*Figure 3. ESP32CAM-RTSP status page after connecting directly to the ESP32-CAM access point.*

The status page confirmed that:

- Board type was `esp32cam_ai_thinker`
- PSRAM size was 4 MB
- Flash size was 4 MB
- The camera initialized successfully

The initial camera settings were kept at their default values:

- Resolution: QVGA (320×240)
- Frame duration: 200 ms (5 FPS)
- JPEG quality: 14
- Frame buffers: 2

The ESP32-CAM was then configured to connect to the local Wi-Fi hotspot.

The Wi-Fi SSID and corresponding password were entered in the configuration page while keeping the default camera settings unchanged.

![ESP32CAM-RTSP configuration page](docs/images/rtsp_wifi_configuration.png)

*Figure 4. ESP32CAM-RTSP configuration page used to configure the Wi-Fi connection.*

After applying the configuration and restarting the ESP32-CAM, the device successfully connected to the hotspot.

The PlatformIO Serial Monitor was opened at 115200 baud to observe the connection process. The output confirmed that the ESP32-CAM connected to the Wi-Fi network and that the RTSP server started successfully on TCP port 554.

The assigned IP address during this test was:

`172.20.10.7`

![ESP32CAM-RTSP serial output](docs/images/rtsp_wifi_serial_output.png)

*Figure 5. Serial Monitor confirming the Wi-Fi connection, assigned IP address and successful startup of the RTSP server.*

### Single-Camera RTSP Test

The computer and ESP32-CAM were connected to the same Wi-Fi network.

VLC Media Player was used as the RTSP client.

The following network stream was opened in VLC:

`rtsp://172.20.10.7:554/mjpeg/1`

The live camera video was successfully displayed in VLC.

This confirmed that the ESP32-CAM could operate as an RTSP streaming camera and that the first single-camera RTSP setup was working correctly.

![ESP32-CAM RTSP stream in VLC](docs/images/rtsp_vlc_stream.png)

*Figure 6. Live RTSP video from the ESP32-CAM displayed in VLC Media Player.*


### Two-Camera RTSP Test

After successfully testing RTSP streaming with a single ESP32-CAM, a second ESP32-CAM was configured with the same RTSP firmware and camera settings.

Both ESP32-CAM devices were connected to the same Wi-Fi hotspot and received separate local IP addresses:

- Camera 1: `172.20.10.7`
- Camera 2: `172.20.10.8`

The laptop was connected to the same Wi-Fi network and the two RTSP streams were opened simultaneously in separate VLC media player windows using:

- Camera 1: `rtsp://172.20.10.7:554/mjpeg/1`
- Camera 2: `rtsp://172.20.10.8:554/mjpeg/1`

Both ESP32-CAM devices successfully displayed live video simultaneously. This confirmed that two ESP32-CAM devices could operate on the same network and provide independent RTSP streams at the same time.

![Simultaneous RTSP streams from two ESP32-CAM devices](docs/images/two_camera_rtsp_stream.png)

*Figure 7. Simultaneous RTSP streaming from two ESP32-CAM devices displayed in separate VLC Media Player windows.*


### AIoT Garage RTSP Server Integration

After verifying simultaneous RTSP streaming from two ESP32-CAM devices locally, the cameras were connected to the AIoT Garage network for integration with the central RTSP streaming system.

Both ESP32-CAM devices were configured to connect to the AIoT Garage Wi-Fi network while keeping the same camera settings:

- Resolution: QVGA (320×240)
- Frame duration: 200 ms (5 FPS)
- JPEG quality: 14

After connecting to the network, the cameras received separate local IP addresses:

- Camera 1: `192.168.52.141`
- Camera 2: `192.168.52.253`

The RTSP streams were first verified directly using VLC Media Player:

- Camera 1: `rtsp://192.168.52.141:554/mjpeg/1`
- Camera 2: `rtsp://192.168.52.253:554/mjpeg/1`

Both streams were successfully displayed.

The camera streams were then integrated with the go2rtc streaming application running on the AIoT Garage server. The streams were configured as:

- `esp32cam_0`
- `esp32cam_1`

Both camera streams were successfully accessed through the go2rtc web interface.

This confirmed that the ESP32-CAM RTSP streams could be received and accessed through the central AIoT Garage streaming system.


![Simultaneous go2rtc camera streams](docs/images/dual_go2rtc_streaming.png)

*Simultaneous video streaming from two ESP32-CAM devices through the go2rtc web interface.*


## Performance Evaluation

Following the successful implementation and integration of both ESP32-CAM devices with the AIoT Garage streaming system, experiments were conducted to evaluate the effect of simultaneous camera operation on streaming performance.

### Experimental Setup

The experimental setup consisted of:

- Two ESP32-CAM devices equipped with OV2640 camera modules
- AIoT Garage 2.4 GHz Wi-Fi network
- Central server running go2rtc (v1.9.14)
- Laptop running Google Chrome
- Custom JavaScript-based measurement script
- Digital stopwatch for latency estimation
- Microsoft Excel for data analysis and visualisation

Both ESP32-CAM devices transmitted RTSP video streams to the go2rtc server. The streams were accessed through the go2rtc web interface using Google Chrome.


![System architecture](docs/images/system_architecture.png)

*System architecture of the implemented ESP32-CAM RTSP streaming and performance evaluation system.*


![Physical experimental setup](docs/images/IMG_3855.jpeg)

*Physical experimental setup used for the performance evaluation of two ESP32-CAM devices.*



#### Camera Settings

The following camera settings were maintained throughout the formal experiments:

| Parameter | Configured value |
|---|---|
| Resolution | QVGA (320 × 240 pixels) |
| Image format | JPEG |
| Frame interval | 200 ms |
| Nominal frame rate | 5 FPS |
| JPEG quality parameter | 14 |
| Brightness | 0 |
| Contrast | 0 |
| Saturation | 0 |
| White balance | Automatic |
| Exposure control | Automatic |
| Gain control | Automatic |

Camera positioning, captured scene, wireless network and streaming infrastructure were kept consistent as far as practicable throughout the experiments.

### Experimental Configurations

Three experimental configurations were established to compare independent and simultaneous camera operation.

| Configuration | Camera 0 | Camera 1 | Repetitions | Run identifiers |
|---|---|---|---:|---|
| A | Active | Powered off | 3 | A1, A2, A3 |
| B | Powered off | Active | 3 | B1, B2, B3 |
| C | Active | Active | 3 | C1, C2, C3 |

Each configuration was repeated three times, resulting in nine experimental runs and twelve individual camera measurements.

#### Experimental Procedure

- Preliminary trial conducted to verify the measurement procedure
- Preliminary results excluded from the final comparative analysis
- Warm-up period: 30 seconds before each measurement
- Measurement duration: 300 seconds per run
- Total formal measurement duration: 45 minutes
- Common starting timestamp used for simultaneous camera measurements

The formal experiments were conducted in the following alternating sequence:

`A1 → B1 → C1 → A2 → B2 → C2 → A3 → B3 → C3`

This sequence was selected to reduce the potential influence of changes in experimental conditions over time.


### Measurement Methodology

Streaming performance was evaluated at the receiving end of the streaming system using Google Chrome. The go2rtc web interface delivered MJPEG video through WebSocket connections.

A custom JavaScript measurement script was executed in Chrome Developer Tools and attached to the existing WebSocket connection without establishing an additional video stream.

JPEG frames were identified using the following markers:

- Start of Image (SOI): `FF D8`
- End of Image (EOI): `FF D9`

Each recognised JPEG message was counted as one received frame.

The measurement script recorded:

- Sequential frame number
- Frame arrival time relative to the measurement start (ms)
- Interval since the previous frame (ms)
- JPEG payload size (bytes)

Frame arrival timestamps were obtained using `performance.now()`, while payload sizes were determined using the `byteLength` property.

The collected frame-level data were exported in CSV format for subsequent analysis using Microsoft Excel.


#### Measurement Script

The JavaScript measurement script developed and used during the formal experiments is available at:

[`scripts/measurement.js`](scripts/measurement.js)

The script monitors an existing WebSocket connection carrying MJPEG video without establishing an additional video stream.

The main functionalities of the script include:

- Scheduled measurement start using a specified timestamp
- Fixed measurement duration of 300 seconds
- JPEG frame identification using SOI and EOI markers
- Frame arrival timestamp recording
- JPEG payload size recording
- Frame arrival interval calculations
- Sample standard deviation calculations
- Detection of frame arrival intervals exceeding one second
- Detection of WebSocket connection interruptions
- Recording of unrecognised binary messages
- Generation of measurement summaries
- Generation of frame-level CSV data

The scheduled starting timestamp allows measurements from multiple camera streams to be initiated at approximately the same time.


#### Running the Measurement Script

1. Open the required camera stream through the go2rtc web interface in Google Chrome.
2. Open Chrome Developer Tools.
3. Identify the existing WebSocket connection carrying the MJPEG stream.
4. Obtain a reference to the WebSocket object and store it as a temporary variable named `temp1`.
5. Open the JavaScript measurement script.
6. Replace `REPLACE_WITH_START_TIME` with a valid future timestamp in ISO 8601 format.
7. Execute the script in the Chrome Developer Tools Console.
8. Wait until the scheduled measurement begins.
9. Allow the measurement to run for 300 seconds.
10. Retrieve the measurement summary and raw CSV data after completion.

Example timestamp configuration:

```javascript
const startAt = Date.parse("2026-12-10T12:30:00+02:00");
```

The timestamp above is an illustrative example and must be replaced with a valid future timestamp before execution.

For simultaneous camera measurements, execute the script separately for each camera stream using the same scheduled starting timestamp.

> **Note:** For simultaneous camera measurements, use separate browser tabs or execution contexts for each camera. The measurement summary and raw CSV variables are overwritten when another measurement completes within the same execution context.

The measurement duration is configured in milliseconds:

```javascript
const duration = 300000;
```

The WebSocket connection must remain open throughout the measurement period.


#### Exporting Measurement Data

After the measurement is completed, the calculated performance metrics are displayed in the Developer Tools Console.

The measurement summary can be copied to the clipboard using:

```javascript
copy(JSON.stringify(window.measurementSummary, null, 2));
```

The raw frame-level measurement data can be copied using:

```javascript
copy(window.measurementRawCSV);
```

The copied raw data can then be saved as a CSV file and imported into Microsoft Excel for further analysis.

The CSV file contains the following columns:

| Column | Description |
|---|---|
| frame_number | Sequential received JPEG frame number |
| arrival_time_ms | Frame arrival time relative to measurement start |
| interval_ms | Time since the previous received JPEG frame |
| bytes | JPEG payload size in bytes |

The first frame does not have a preceding frame arrival interval, so its interval field is left empty.

The measurement summary and raw data should be saved separately for each camera and experimental run before starting another measurement.

#### Received Frame Rate (FPS)

The received frame rate was calculated by dividing the total number of recognised JPEG frames by the measurement duration.

$$
FPS = \frac{N}{T}
$$

Where:

- N = Total number of received JPEG frames
- T = Measurement duration (s)

The measured frame rates were compared against the nominal frame rate of 5 FPS and between independent and simultaneous camera operation.

#### Estimated End-to-End Latency

Latency was estimated using a stopwatch-based visual measurement method.

A digital stopwatch was displayed on the laptop screen, and both ESP32-CAM devices were positioned to capture it. The actual stopwatch and the received video streams were displayed simultaneously.

Screenshots were captured at approximately 30-second intervals during each formal measurement period.


![Stopwatch-based latency measurement](docs/images/Screenshot 2026-12-10 181538.png)

*Example of the stopwatch-based visual method used to estimate end-to-end streaming latency.*


Latency was estimated using:

$$
L = (t_a - t_v) \times 1000
$$

Where:

- L = Estimated end-to-end latency (ms)
- t_a = Actual stopwatch reading (s)
- t_v = Stopwatch reading visible in the received video stream (s)

#### JPEG Payload Data Rate

The average JPEG payload data rate was calculated using the total size of received JPEG frames over the measurement duration.

$$
R = \frac{B \times 8}{T \times 1000}
$$

Where:

- R = Average JPEG payload data rate (kbps)
- B = Total received JPEG payload size (bytes)
- T = Measurement duration (s)

This metric represents the JPEG payload data rate rather than the total network bandwidth consumption, as protocol overhead is excluded.

#### Frame Arrival Stability

Streaming stability was evaluated by analysing the intervals between consecutively received JPEG frames.

$$
\Delta t_i = t_i - t_{i-1}
$$

The following statistics and indicators were recorded:

- Mean frame arrival interval
- Minimum frame arrival interval
- Maximum frame arrival interval
- Sample standard deviation of frame arrival intervals
- Number of frame arrival intervals exceeding one second
- WebSocket connection interruptions

A lower standard deviation indicates more consistent frame delivery, while a higher standard deviation indicates greater variation in frame arrival intervals.


### Data Analysis

Microsoft Excel was used to organise, process, analyse and visualise the experimental data.

For each camera, the mean performance metric values across the three repetitions were calculated under independent and simultaneous operation.

The relative percentage change between the two operating conditions was calculated using:

$$
P = \frac{V_s - V_i}{V_i} \times 100
$$

Where:

- P = Relative percentage change (%)
- V_s = Mean metric value during simultaneous operation
- V_i = Mean metric value during independent operation

Unrounded metric values were used when calculating percentage changes to minimise rounding errors.

Tables and graphs were prepared to compare streaming performance between the experimental configurations.


The Excel workbook used for processing, analysing and visualising the experimental data is available at:

[ESP32-CAM Performance Evaluation Workbook](data/ESP32_CAM_Performance_Evaluation.xlsx)


The original frame-level measurement data and the Excel workbook used for data analysis are available in the [data](data/) directory.

The complete collection of experimental evidence and latency measurement screenshots is retained separately.



### Experimental Results

A total of nine formal experimental runs were conducted, resulting in twelve individual camera measurements across the three experimental configurations.

The following table summarises the mean performance metric values obtained during independent and simultaneous camera operation.

| Performance metric | Camera | Independent | Simultaneous | Relative change |
|---|---|---:|---:|---:|
| Received frame rate (FPS) | Camera 0 | 4.966 | 4.766 | -4.03% |
| Received frame rate (FPS) | Camera 1 | 4.944 | 4.886 | -1.19% |
| Estimated latency (ms) | Camera 0 | 345.54 | 436.81 | +26.42% |
| Estimated latency (ms) | Camera 1 | 348.41 | 364.70 | +4.68% |
| JPEG payload data rate (kbps) | Camera 0 | 358.23 | 393.55 | +9.86% |
| JPEG payload data rate (kbps) | Camera 1 | 402.21 | 459.91 | +14.34% |
| Frame interval standard deviation (ms) | Camera 0 | 10.89 | 45.83 | +320.83% |
| Frame interval standard deviation (ms) | Camera 1 | 24.62 | 33.51 | +36.12% |

No WebSocket connection interruptions were recorded during the formal experiments.


#### Received Frame Rate

![Received frame rate comparison](results/graphs/fps_comparison.png)

*Comparison of mean received frame rates under independent and simultaneous camera operation.*

#### Estimated End-to-End Latency

![Estimated latency comparison](results/graphs/latency_comparison.png)

*Comparison of mean estimated end-to-end latency under independent and simultaneous camera operation.*

#### JPEG Payload Data Rate

![JPEG payload data rate comparison](results/graphs/data_rate_comparison.png)

*Comparison of mean JPEG payload data rates under independent and simultaneous camera operation.*

#### Frame Arrival Stability

![Frame arrival stability comparison](results/graphs/frame_stability_comparison.png)

*Comparison of mean frame arrival interval standard deviations under independent and simultaneous camera operation.*


### Key Findings

- Both ESP32-CAM devices maintained mean received frame rates close to the nominal 5 FPS during simultaneous operation.
- Mean estimated end-to-end latency increased for both cameras during simultaneous operation.
- Both cameras exhibited increased mean JPEG payload data rates.
- Frame arrival intervals became less consistent during simultaneous operation.
- Camera 0 experienced greater performance degradation than Camera 1, particularly in terms of latency and frame arrival stability.
- No WebSocket connection interruptions were recorded during the formal experiments.

The experimental results demonstrate the feasibility of simultaneous video streaming from two ESP32-CAM devices under the evaluated conditions, despite the observed performance degradation.

The implemented prototype and measurement methodology provide a foundation for further development and scalability investigations within the AIoT Garage.


## Troubleshooting and Challenges

The following problems were encountered while progressing through different stages in this project. The solutions and verification steps are documented to make the setup easier to reproduce. 

### ESP32-CAM upload fails with "No serial data received"

**Problem**

When uploading firmware through Arduino IDE, compilation completed successfully, but the upload failed with:

> Failed to connect to ESP32: No serial data received.

The correct COM port was selected and the ESP32-CAM was connected through USB.

**Solution**

The ESP32 needed to be placed into flashing/download mode manually following these steps.

1. Hold the **FLASH** button.
2. Press and release the **RST** button.
3. Keep **FLASH** pressed briefly.
4. Release **FLASH**.
5. Upload the sketch from Arduino IDE.

After entering flashing mode correctly, the firmware uploaded successfully.

**Verification**

The Serial Monitor was opened at **115200 baud** and the **RST** button was pressed.

The ESP32 successfully printed:

`ESP32 is working!`

---

### ESP32-CAM does not connect to iPhone hotspot

**Problem**

After configuring the ESP32-CAM to connect to an iPhone hotspot, the Serial Monitor continuously displayed:

`WiFi connecting................................`

The ESP32-CAM did not initially connect to the hotspot.

**Solution**

The laptop network information showed that the iPhone hotspot was operating on the 5 GHz Wi-Fi band. Since the ESP32 uses 2.4 GHz Wi-Fi, **Maximize Compatibility** was enabled in the iPhone Personal Hotspot settings.

The `WiFiScan` example in Arduino IDE was also used to check whether the ESP32 could detect the hotspot.

The ESP32 successfully detected:

`Visal’s iphone | -45 dBm | Channel 6 | WPA2`

This confirmed that the ESP32 Wi-Fi and antenna were working and that the hotspot was available on a compatible network.

The exact hotspot SSID and password were then used in the CameraWebServer program.

**Verification**

After uploading and restarting the ESP32-CAM, the Serial Monitor displayed:

`WiFi connecting...`

`WiFi connected`

`Camera Ready! Use 'http://172.20.10.7' to connect`

The ESP32-CAM was successfully connected to the iPhone hotspot.

---

### Old Serial Monitor output caused misleading camera error

**Problem**

While testing the CameraWebServer program, the Serial Monitor showed the following errors:

> Detected camera not supported.

> Camera probe failed with error 0x106 (ESP_ERR_NOT_SUPPORTED)

> Camera init failed with error 0x106

This initially appeared to indicate a problem with the OV2640 camera or the ESP32-CAM configuration.

**Solution**

The camera was confirmed to be an **OV2640**, and `CAMERA_MODEL_AI_THINKER` was correctly selected in the CameraWebServer configuration.

The Serial Monitor was then cleared before running the ESP32-CAM again. It was discovered that the previous camera errors were old output remaining from earlier runs and were being confused with the current output.

Clearing the Serial Monitor made it possible to observe only the messages from the latest boot.

**Verification**

After clearing the Serial Monitor and restarting the ESP32-CAM, the output showed:

`WiFi connecting...`

`WiFi connected`

`Camera Ready! Use 'http://172.20.10.7' to connect`

Opening the IP address in the browser successfully displayed the **ESP32 OV2640 camera web interface**.

This showed that the camera and CameraWebServer were working correctly.

---

### ESP32CAM-RTSP cannot find the configured iPhone hotspot

**Problem**

After configuring the ESP32CAM-RTSP firmware to connect to the iPhone hotspot, the ESP32-CAM was unable to find the configured Wi-Fi network.

The Serial Monitor displayed:

`Reason: 201 - NO_AP_FOUND`

The ESP32-CAM therefore did not connect to the hotspot or receive a local IP address.

**Solution**

The iPhone Personal Hotspot settings were checked and **Allow Others to Join** and **Maximize Compatibility** were enabled.

The iPhone Personal Hotspot settings page was kept open while the ESP32-CAM was restarted.

The ESP32CAM-RTSP firmware first created its own configuration access point and waited for 30 seconds before attempting to connect to the configured Wi-Fi network. Therefore, the Serial Monitor was observed until the connection attempt started.

**Verification**

After restarting the ESP32-CAM and waiting for the startup period, the Serial Monitor displayed:

`Connecting to [Visal’s iphone]`

followed by:

`WiFi connected`

`IP address: 172.20.10.7`

The RTSP server then started successfully:

`RTSP server listening on TCP port 554`

The stream was successfully opened in VLC using:

`rtsp://172.20.10.7:554/mjpeg/1`

Live video from the ESP32-CAM was displayed successfully.

---

### PlatformIO `pio` command not recognized in PowerShell

**Problem**

When attempting to build the RTSP firmware from the VS Code PowerShell terminal using:

`pio run -e esp32cam_ai_thinker`

PowerShell returned:

> pio : The term 'pio' is not recognized as the name of a cmdlet, function, script file, or operable program.

The PlatformIO extension was already installed in Visual Studio Code.

**Solution**

Instead of using the `pio` command directly from PowerShell, the PlatformIO graphical project tasks in Visual Studio Code were used.

The firmware was built from:

`PlatformIO → Project Tasks → esp32cam_ai_thinker → General → Build`

The firmware was then uploaded using:

`PlatformIO → Project Tasks → esp32cam_ai_thinker → General → Upload`

**Verification**

PlatformIO successfully completed the build and displayed a successful build status.

The firmware upload also completed successfully for:

`esp32cam_ai_thinker`

The ESP32-CAM restarted with the ESP32CAM-RTSP firmware and created its configuration access point.

---

### ESP32CAM-RTSP configuration remained after reflashing firmware

**Problem**

While preparing the ESP32-CAM for connection to the AIoT Garage network, the password for the ESP32CAM-RTSP configuration access point was no longer known.

The ESP32CAM-RTSP firmware was uploaded again using the PlatformIO environment:

`esp32cam_ai_thinker`

However, after reflashing and restarting the ESP32-CAM, the previous configuration was still present and the access point continued to require the previously configured password.

**Solution**

It was discovered that uploading the firmware again did not remove the previously stored configuration.

The ESP32 flash memory was therefore completely erased using the PlatformIO executable directly from PowerShell:

```powershell
& "C:\Users\vis9M\.platformio\penv\Scripts\platformio.exe" run -e esp32cam_ai_thinker -t erase
```

The ESP32-CAM was placed into flashing/download mode using the **FLASH** and **RST** buttons before performing the erase.

After the flash memory was successfully erased, the ESP32CAM-RTSP firmware was uploaded again using the `esp32cam_ai_thinker` environment.

**Verification**

After restarting the ESP32-CAM, the Serial Monitor showed that the previous configuration had been removed and the device started in its initial configuration mode.

The ESP32-CAM created its configuration access point again and the configuration interface at:

`http://192.168.4.1`

could be accessed.

The ESP32-CAM was then successfully configured for the AIoT Garage Wi-Fi network.

---

### ESP32-CAM Wi-Fi connection fails with `4WAY_HANDSHAKE_TIMEOUT`

**Problem**

While connecting the second ESP32-CAM to the AIoT Garage Wi-Fi network, the device detected the network but failed to establish the connection.

The Serial Monitor displayed:

`Reason: 15 - 4WAY_HANDSHAKE_TIMEOUT`

The ESP32-CAM therefore did not initially receive an IP address from the AIoT Garage network.

**Solution**

The ESP32CAM-RTSP configuration interface was opened by connecting to the ESP32-CAM configuration access point.

The AIoT Garage Wi-Fi credentials were entered again and the configuration was saved.

The ESP32-CAM was then restarted and allowed to reconnect to the configured Wi-Fi network.

**Verification**

After restarting, the Serial Monitor displayed:

`WiFi connected`

The second ESP32-CAM received the local IP address:

`192.168.52.253`

The RTSP server also started successfully on TCP port 554.

The camera stream was then successfully opened in VLC using:

`rtsp://192.168.52.253:554/mjpeg/1`

This confirmed that the ESP32-CAM had successfully connected to the AIoT Garage network and that its RTSP stream was accessible.


### Challenge — Damaged Camera Ribbon Cables and Replacement Camera Initialization Failure

**Problem:**

During hardware development, the ribbon cables of the original ESP32-CAM camera modules were accidentally damaged, making the cameras unusable. Two replacement camera modules, advertised by the vendor as OV2640 sensors, were obtained.

After installing the replacement modules, one camera worked successfully, while the other, marked `XRZ0F3M-V240-V2.0`, failed during initialization.

**Solution:**

A new OV2640 camera module was obtained to replace the failing camera module.

**Verification:**

The replacement camera module was successfully initialized, and its video streaming functionality was verified.

Both ESP32-CAM devices were subsequently integrated with the AIoT Garage streaming system, allowing the planned simultaneous camera performance experiments to be completed.


**Error message:**

```text
E (87) i2c.master: I2C transaction timeout detected
E (87) sccb-ng: SCCB_Write Failed addr:0x30, reg:0x3e, data:0x00, ret:259
E (87) camera: Camera probe failed with error 0xffffffff(ESP_FAIL)
Camera init failed with error 0xffffffff
```

**Troubleshooting steps:**

1. Checked the camera ribbon-cable connections.
2. Tested the working replacement camera (`OV2640-75MM`) on both ESP32-CAM boards.
3. Confirmed that the working camera operated successfully on both boards.
4. Tested the failing replacement camera (`XRZ0F3M-V240-V2.0`) on both ESP32-CAM boards.
5. Observed the same camera initialization error on both boards.

**Lesson learned:**

Camera ribbon cables and connectors should be handled carefully, with power disconnected during installation or removal. When camera initialization fails, swapping camera modules between known-working boards can help isolate whether the problem originates from the camera module or the ESP32-CAM board.


## Limitations and Future Work

### Limitations

The experimental results should be interpreted considering the following limitations:

- Only two ESP32-CAM devices were evaluated.
- Experiments were conducted using a single camera configuration, network environment and streaming infrastructure.
- Each experimental configuration was repeated three times.
- End-to-end latency was estimated using a stopwatch-based visual measurement method.
- JPEG payload data rate measurements excluded network protocol overhead.
- The individual contributions of camera processing, wireless communication, server processing and browser rendering to performance degradation were not isolated.

Therefore, the findings are specific to the evaluated experimental conditions and cannot be directly generalised to larger multi-camera streaming systems.

### Future Work

Potential areas for further investigation include:

- Evaluating simultaneous streaming with three or more ESP32-CAM devices.
- Investigating the effects of different resolutions, frame rates and JPEG quality settings.
- Evaluating performance under different wireless network conditions.
- Developing an automated end-to-end latency measurement method.
- Monitoring network utilisation and server resource consumption.
- Conducting longer-duration experiments to evaluate streaming reliability.
- Investigating the underlying causes of performance degradation during simultaneous camera operation.

The implemented system, measurement script and experimental methodology can serve as a starting point for future research and development within the AIoT Garage.


## Thesis

This project was completed as part of the following Bachelor of Engineering thesis:

**Performance Evaluation of Multiple ESP32-CAM Devices in an RTSP Streaming System**

- Author: Visal Samarakoon
- Institution: Metropolia University of Applied Sciences
- Degree Programme: Information Technology
- Major: Smart IoT Systems
- Year: 2026

The full thesis is publicly available on Theseus:

[Read the full thesis](https://urn.fi/URN:NBN:fi:amk-2026121644572)

## Acknowledgements

This project was carried out in collaboration with the AIoT Garage at Metropolia University of Applied Sciences.

The repository is intended to support future research, development and experimentation involving embedded camera systems and multi-camera video streaming.

## Third-Party Software

- [ESP32CAM-RTSP](https://github.com/rzeldent/esp32cam-rtsp)
- [go2rtc](https://github.com/AlexxIT/go2rtc)
- [Arduino-ESP32](https://github.com/espressif/arduino-esp32)


