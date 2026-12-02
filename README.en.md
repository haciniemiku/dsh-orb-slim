# dsh-orb

[中文](README.md) · **English** · [日本語](README.ja.md)

A cute floating-ball assistant for DeepSeek Harness. The session you have open follows
the ball around the desktop — switching sessions in the main window switches the ball, and
a message typed into the ball lands in that same conversation.
Not a second assistant: a second screen for the one you already have.

![The ball floating next to a browser window](docs/hero.jpg)

## What makes it different

- **No session switching**: change session in the main window and the ball follows; both show the same conversation
- **State lives on the ball**: idle / thinking / running a tool / waiting for approval / done — the rim colour is the progress
- **Approvals without leaving**: the card shows read-only on the ball, one click jumps back to the main window
- **It folds**: double-click the ball and only the input box is left, always one question away
- **Gestures that feel right**: hover to expand, drag to move, dock to an edge, click to pin

## Install

Download the latest `dsh-orb-*.tgz` from [Releases](https://github.com/haciniemiku/dsh-orb-slim/releases),
then in DSH open **Plugins → Add plugin**, pick the file, and enable it.

## Known limits

- The expand animation is not smooth yet: the window resizes in one frame, so the page can only fake growth with scale
- Windows draws a 1px accent border around a focused window

## Origin

A slim fork of [mini-yifan/dsh-orb-cordis](https://github.com/mini-yifan/dsh-orb-cordis) (MIT):
desktop control, mesh and voice are gone; the ball and the session mirror remain. MIT, see [LICENSE](LICENSE).
