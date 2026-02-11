# capacitor-watch-sync

Sync data from Capacitor app to Apple Watch app

## Install

```bash
npm install capacitor-watch-sync
npx cap sync
```

## API

<docgen-index>

* [`pushDataToWatch(...)`](#pushdatatowatch)
* [`checkWatchStatus()`](#checkwatchstatus)
* [`openWatchApp()`](#openwatchapp)
* [Interfaces](#interfaces)

</docgen-index>

<docgen-api>
<!--Update the source file JSDoc comments and rerun docgen to update the docs below-->

### pushDataToWatch(...)

```typescript
pushDataToWatch(data: object) => Promise<void>
```

| Param      | Type                |
| ---------- | ------------------- |
| **`data`** | <code>object</code> |

--------------------


### checkWatchStatus()

```typescript
checkWatchStatus() => Promise<WatchStatus>
```

**Returns:** <code>Promise&lt;<a href="#watchstatus">WatchStatus</a>&gt;</code>

--------------------


### openWatchApp()

```typescript
openWatchApp() => Promise<void>
```

Open the Apple Watch app on iOS, so user can install our watch app.

--------------------


### Interfaces


#### WatchStatus

| Prop                      | Type                 | Description                                  |
| ------------------------- | -------------------- | -------------------------------------------- |
| **`isSupported`**         | <code>boolean</code> | if iPhone supports Apple Watch               |
| **`isPaired`**            | <code>boolean</code> | if iPhone is paired with Apple Watch         |
| **`isWatchAppInstalled`** | <code>boolean</code> | if our watch app is installed on Apple Watch |

</docgen-api>
