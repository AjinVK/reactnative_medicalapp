import { Asset } from 'expo-asset';
import * as FileSystem from 'expo-file-system/legacy';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Platform,
    Pressable,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';
import { IconSymbol } from '../ui/icon-symbol';

// ─── Bundled PDF asset ────────────────────────────────────────────────────────
const PDF_ASSET = require('@/assets/pdf/asthma-education-program.pdf');

export default function Educational() {
    const [htmlContent, setHtmlContent] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState<string | null>(null);
    const [totalPages, setTotalPages] = useState<number | null>(null);
    const [currentPage, setCurrentPage] = useState<number>(1);
    const [pdfUri, setPdfUri] = useState<string | null>(null);

    const isIOS = Platform.OS === 'ios';

    useEffect(() => {
        let isMounted = true;

        async function loadPdf() {
            try {
                setLoading(true);
                setLoadError(null);

                // 1. Resolve the bundled asset
                const [asset] = await Asset.loadAsync(PDF_ASSET);
                const uri = asset.localUri || asset.uri;
                if (!uri) throw new Error('Could not resolve PDF asset.');

                // ── iOS: let WKWebView render the PDF natively (robust,
                //    offline, memory-safe). ──
                if (isIOS) {
                    if (!isMounted) return;
                    setPdfUri(uri);
                    return;
                }

                // 2. Android: read PDF as base64 string for PDF.js
                const base64Data = await FileSystem.readAsStringAsync(uri, {
                    encoding: FileSystem.EncodingType.Base64,
                });

                if (!isMounted) return;

                // 3. Build HTML page using Mozilla PDF.js with IntersectionObserver for current page tracking
                const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=3.0, user-scalable=yes" />
  <script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"></script>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      background-color: #F4F7F9;
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 12px 8px;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    }
    #container {
      width: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 12px;
    }
    canvas {
      width: 100% !important;
      height: auto !important;
      max-width: 900px;
      background: white;
      border-radius: 8px;
      box-shadow: 0 3px 10px rgba(0, 0, 0, 0.08);
    }
    #status {
      color: #000000;
      font-size: 14px;
      font-weight: 500;
      padding: 24px;
      text-align: center;
    }
  </style>
</head>
<body>
  <div id="status">Rendering pages...</div>
  <div id="container"></div>

  <script>
    pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const pageNum = entry.target.getAttribute('data-page');
          if (pageNum) {
            window.ReactNativeWebView && window.ReactNativeWebView.postMessage(
              JSON.stringify({ type: 'PAGE_CHANGE', page: Number(pageNum) })
            );
          }
        }
      });
    }, { threshold: 0.4 });

    const rawData = atob("${base64Data}");
    const uint8Array = new Uint8Array(rawData.length);
    for (let i = 0; i < rawData.length; i++) {
      uint8Array[i] = rawData.charCodeAt(i);
    }

    pdfjsLib.getDocument({ data: uint8Array }).promise.then(async function(pdf) {
      const status = document.getElementById('status');
      const container = document.getElementById('container');
      status.style.display = 'none';

      window.ReactNativeWebView && window.ReactNativeWebView.postMessage(
        JSON.stringify({ type: 'PAGES_COUNT', count: pdf.numPages })
      );

      for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
        const page = await pdf.getPage(pageNum);
        const viewport = page.getViewport({ scale: 2.0 });
        const canvas = document.createElement('canvas');
        canvas.setAttribute('data-page', pageNum);
        observer.observe(canvas);

        const context = canvas.getContext('2d');
        canvas.height = viewport.height;
        canvas.width = viewport.width;
        container.appendChild(canvas);

        await page.render({ canvasContext: context, viewport: viewport }).promise;
      }
    }).catch(function(err) {
      document.getElementById('status').innerText = 'Error loading PDF: ' + err.message;
    });
  </script>
</body>
</html>
`;
                setHtmlContent(html);
            } catch (err: any) {
                console.error('Error loading PDF:', err);
                if (isMounted) {
                    setLoadError(err?.message ?? 'Failed to load PDF.');
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        }

        loadPdf();

        return () => {
            isMounted = false;
        };
    }, []);

    const handleMessage = (event: any) => {
        try {
            const data = JSON.parse(event.nativeEvent.data);
            if (data.type === 'PAGES_COUNT') {
                setTotalPages(data.count);
            } else if (data.type === 'PAGE_CHANGE') {
                setCurrentPage(data.page);
            }
        } catch {
            // ignore non-json messages
        }
    };

    return (
        <SafeAreaView className='flex-1 bg-[white] px-4'>
            {/* ── Header with Centered Topic & Page Count ── */}
            <View className='mt-[10px] mb-3 flex-row items-center justify-between'>
                <Pressable className="active:opacity-70" onPress={router.back}>
                    <IconSymbol name={"arrow-left.fill"} size={25} color={"black"} />
                </Pressable>

                {/* ── Topic & Out of Pages in Center ── */}
                <View className="items-center justify-center flex-1 mx-3">
                    <Text className="text-[16px] font-bold text-[#111] text-center" numberOfLines={1}>
                        Asthma Education
                    </Text>
                    {totalPages ? (
                        <Text className="text-[12px] text-[#777] font-medium mt-[1px]">
                            {currentPage} / {totalPages} Pages
                        </Text>
                    ) : null}
                </View>

                <IconSymbol name={"search.outline"} size={20} color={'black'} />
            </View>

            <View className="w-full h-[1px] bg-[#E4E4E45C]" />

            {/* ── Full Page PDF Content ── */}
            <View style={styles.content}>
                {loading && (
                    <View style={styles.centerBox}>
                        <ActivityIndicator size="large" color="#1E6B8D" />
                        <Text style={styles.statusText}>Loading document…</Text>
                    </View>
                )}

                {loadError && (
                    <View style={styles.centerBox}>
                        <Text style={styles.errorIcon}>⚠️</Text>
                        <Text style={styles.errorTitle}>Could not load document</Text>
                        <Text style={styles.errorMsg}>{loadError}</Text>
                    </View>
                )}

                {pdfUri && (
                    <WebView
                        originWhitelist={['*']}
                        source={{ uri: pdfUri }}
                        style={styles.webview}
                        javaScriptEnabled={false}
                        scalesPageToFit={true}
                        showsVerticalScrollIndicator={false}
                    />
                )}

                {htmlContent && !pdfUri && (
                    <WebView
                        originWhitelist={['*']}
                        source={{ html: htmlContent }}
                        style={styles.webview}
                        onMessage={handleMessage}
                        javaScriptEnabled={true}
                        domStorageEnabled={true}
                        scalesPageToFit={true}
                        showsVerticalScrollIndicator={false}
                    />
                )}
            </View>
        </SafeAreaView>
    );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
    content: {
        flex: 1,
        backgroundColor: '#F4F7F9',
        marginTop: 10,
        borderRadius: 12,
        overflow: 'hidden',
    },
    webview: {
        flex: 1,
        backgroundColor: 'transparent',
    },
    centerBox: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        padding: 24,
    },
    statusText: {
        fontSize: 14,
        color: '#555',
        marginTop: 8,
    },
    errorIcon: {
        fontSize: 36,
    },
    errorTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#333',
    },
    errorMsg: {
        fontSize: 13,
        color: '#777',
        textAlign: 'center',
    },
});
