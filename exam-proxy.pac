function FindProxyForURL(url, host) {
  if (isInNet(host, "10.0.0.0", "255.0.0.0")) {
    return "SOCKS5 127.0.0.1:11337";
  }
  return "DIRECT";
}
