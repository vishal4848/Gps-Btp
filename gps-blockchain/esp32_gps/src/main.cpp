#include <Arduino.h>
#include <TinyGPSPlus.h>
#include <WiFi.h>
#include <HTTPClient.h>
#include <ArduinoJson.h>

// --- Configuration ---
const char* WIFI_SSID = "Vishal";
const char* WIFI_PASSWORD = "vishal1234";
const char* SERVER_URL = "http://192.168.190.86:4000/api/locations/update"; // Replace with your laptop's IP
const char* BUGGIE_ID = "B1";

unsigned long lastSendTime = 0;
const unsigned long SEND_INTERVAL = 10000; // 10 seconds
// ---------------------

void sendLocationToBackend(double lat, double lng, double speed, const char* status);

static const uint32_t GPSBaud = 9600;

TinyGPSPlus gps;

// Create Serial2 properly for ESP32
HardwareSerial SerialGPS(2);

static void smartDelay(unsigned long ms);
static void printFloat(float val, bool valid, int len, int prec);
static void printInt(unsigned long val, bool valid, int len);
static void printDateTime(TinyGPSDate &d, TinyGPSTime &t);
static void printStr(const char *str, int len);

void setup()
{
  Serial.begin(115200);

  // RX = 16, TX = 17
  SerialGPS.begin(GPSBaud, SERIAL_8N1, 16, 17);

  Serial.println("GPS STARTED");

  // Connect to Wi-Fi
  Serial.print("Connecting to Wi-Fi");
  WiFi.begin(WIFI_SSID, WIFI_PASSWORD);
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("\nWi-Fi connected!");
  Serial.print("IP Address: ");
  Serial.println(WiFi.localIP());
}

void loop()
{
  static const double IIT_LAT = 32.802066, IIT_LONG = 74.887074;

  printInt(gps.satellites.value(), gps.satellites.isValid(), 5);
  printFloat(gps.hdop.hdop(), gps.hdop.isValid(), 6, 1);
  printFloat(gps.location.lat(), gps.location.isValid(), 11, 6);
  printFloat(gps.location.lng(), gps.location.isValid(), 12, 6);
  printInt(gps.location.age(), gps.location.isValid(), 5);
  printDateTime(gps.date, gps.time);
  printFloat(gps.altitude.meters(), gps.altitude.isValid(), 7, 2);
  printFloat(gps.course.deg(), gps.course.isValid(), 7, 2);
  printFloat(gps.speed.kmph(), gps.speed.isValid(), 6, 2);
  printStr(gps.course.isValid() ? TinyGPSPlus::cardinal(gps.course.deg()) : "*** ", 6);

  unsigned long distanceIIT =
      (unsigned long)TinyGPSPlus::distanceBetween(
          gps.location.lat(),
          gps.location.lng(),
          IIT_LAT,
          IIT_LONG) / 1000;

  printInt(distanceIIT, gps.location.isValid(), 9);

  double courseIIT =
      TinyGPSPlus::courseTo(
          gps.location.lat(),
          gps.location.lng(),
          IIT_LAT,
          IIT_LONG);

  printFloat(courseIIT, gps.location.isValid(), 7, 2);

  const char *cardinalToIIT = TinyGPSPlus::cardinal(courseIIT);

  printStr(gps.location.isValid() ? cardinalToIIT : "*** ", 6);

  printInt(gps.charsProcessed(), true, 6);
  printInt(gps.sentencesWithFix(), true, 10);
  printInt(gps.failedChecksum(), true, 9);

  Serial.println();

  smartDelay(1000);

  if (millis() > 5000 && gps.charsProcessed() < 10)
    Serial.println("No GPS data received: check wiring");

  // Send data to backend every 10 seconds, regardless of GPS fix
  if (millis() - lastSendTime > SEND_INTERVAL) {
    if (gps.location.isValid()) {
      // Real data
      sendLocationToBackend(gps.location.lat(), gps.location.lng(), gps.speed.kmph(), "active");
    } else {
      // Fallback/Mock data (IIT Jammu) to test connection indoors
      sendLocationToBackend(32.802066, 74.887074, 0, "searching");
    }
    lastSendTime = millis();
  }
}

void sendLocationToBackend(double lat, double lng, double speed, const char* status) {
  if (WiFi.status() == WL_CONNECTED) {
    HTTPClient http;
    http.begin(SERVER_URL);
    http.addHeader("Content-Type", "application/json");

    // Construct JSON payload
    StaticJsonDocument<200> doc;
    doc["buggieId"] = BUGGIE_ID;
    doc["latitude"] = lat;
    doc["longitude"] = lng;
    doc["speed"] = speed;
    doc["status"] = status;

    String requestBody;
    serializeJson(doc, requestBody);

    Serial.println("Sending data: " + requestBody);
    int httpResponseCode = http.POST(requestBody);

    if (httpResponseCode > 0) {
      Serial.print("HTTP POST Success, Code: ");
      Serial.println(httpResponseCode);
    } else {
      Serial.print("Error sending POST, Code: ");
      Serial.println(httpResponseCode);
    }
    http.end();
  } else {
    Serial.println("Error in Wi-Fi connection");
  }
}

static void smartDelay(unsigned long ms)
{
  unsigned long start = millis();
  do
  {
    while (SerialGPS.available())
      gps.encode(SerialGPS.read());
  } while (millis() - start < ms);
}

static void printFloat(float val, bool valid, int len, int prec)
{
  if (!valid)
  {
    while (len-- > 1)
      Serial.print('*');
    Serial.print(' ');
  }
  else
  {
    Serial.print(val, prec);
    int vi = abs((int)val);
    int flen = prec + (val < 0.0 ? 2 : 1);
    flen += vi >= 1000 ? 4 : vi >= 100 ? 3 : vi >= 10 ? 2 : 1;
    for (int i = flen; i < len; ++i)
      Serial.print(' ');
  }
  smartDelay(0);
}

static void printInt(unsigned long val, bool valid, int len)
{
  char sz[32] = "*****************";
  if (valid)
    sprintf(sz, "%lu", val);

  sz[len] = 0;
  for (int i = strlen(sz); i < len; ++i)
    sz[i] = ' ';
  if (len > 0)
    sz[len - 1] = ' ';

  Serial.print(sz);
  smartDelay(0);
}

static void printDateTime(TinyGPSDate &d, TinyGPSTime &t)
{
  if (!d.isValid())
    Serial.print("********** ");
  else
  {
    char sz[32];
    sprintf(sz, "%02d/%02d/%02d ", d.month(), d.day(), d.year());
    Serial.print(sz);
  }

  if (!t.isValid())
    Serial.print("******** ");
  else
  {
    char sz[32];
    sprintf(sz, "%02d:%02d:%02d ", t.hour(), t.minute(), t.second());
    Serial.print(sz);
  }

  printInt(d.age(), d.isValid(), 5);
  smartDelay(0);
}

static void printStr(const char *str, int len)
{
  int slen = strlen(str);
  for (int i = 0; i < len; ++i)
    Serial.print(i < slen ? str[i] : ' ');
  smartDelay(0);
}