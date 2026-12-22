---
title: "Resources"
description: "Files from past competitions and the open-source tools the events run on."
---

## Archive

[archive.wccomps.org](https://archive.wccomps.org) holds files from past events, free to download.

- **[Virtual machine images](https://archive.wccomps.org/images/)**: the networks teams defended at WRCCDC invitationals, qualifiers, and regionals, by season from 2015 on.
- **[Packet captures](https://archive.wccomps.org/pcaps/)**: full traffic from the competition network. The oldest is from 2012; not every season is there.
- **[CIRCUS cases](https://archive.wccomps.org/other/dfir/circus/)**: system images and collected evidence from CIRCUS incident response scenarios, from 2024 on.
- **[WRCCDC forensic artifacts](https://archive.wccomps.org/other/dfir/wrccdc-dfir-analysis/)**: Windows and Linux artifacts collected from competition systems and presented at Blue Team Con 2023. Free to use for research with credit to the authors.
- **[Competing for the Future](https://archive.wccomps.org/other/Competing-For-The-Future.pdf)**: slides from 2019 on organizing and automating security competitions.

The archive's [README](https://archive.wccomps.org/README.md) explains how to open the captures, how to import and network the images, and how the black team builds the systems. Windows images need your own license keys. We can't offer support for using the files.

Browsers flag some of the files, so they return 404 on the website. Those are available over SFTP with the [current login](https://archive.wccomps.org/wccomps-sftp-access.txt), which changes weekly.

## Open source

Code we use to run the competitions is public at [github.com/wccomps](https://github.com/wccomps).

### Running an event

- **[battleship](https://github.com/wccomps/battleship)**: a web app for deploying, resetting, snapshotting, and tearing down competition VM pods on Proxmox.
- **[wccomps-portal](https://github.com/wccomps/wccomps-portal)**: competition management for WRCCDC, with team ticketing through a Discord bot and a web app for inject grading and scoring.
- **[reg-portal](https://github.com/wccomps/reg-portal)**: the team registration portal, set up for the CCDC regionals in the 2026-2027 season.
- **[aweful-proxy](https://github.com/wccomps/aweful-proxy)**: a SOCKS5 proxy for reaching many identical team networks by name, with a listener for each team that uses that team's DNS server and NAT range.
- **[aweful-dns](https://github.com/wccomps/aweful-dns)**: a DNS proxy that answers for each team and translates internal addresses to that team's external range.
- **[competitor-container](https://github.com/wccomps/competitor-container)**: the optional "jump box", a container teams reach over SSH to test their services from outside their own network.
- **[container-images](https://github.com/wccomps/container-images)**: shared container images built for WRCCDC.
- **[wrccdc-info-display](https://github.com/wccomps/wrccdc-info-display)**: the lobby display at regionals, a live grid of service status drawn from the [Quotient](https://github.com/dbaseqp/Quotient) scoring engine.

### Websites

- **[wcc-comp-public](https://github.com/wccomps/wcc-comp-public)**: this website.
- **[circus-web](https://github.com/wccomps/circus-web)**: the CIRCUS website.
- **[arena.wrccdc.org](https://github.com/wccomps/arena.wrccdc.org)**: the WRCCDC Arena page, a set of links for students.
