# Linux One-Liners That Earn Their Keep

Five shell snippets from 15 years of Linux.

```
# biggest files
du -ah . | sort -rh | head -20
# find text fast
rg -n 'pattern' .
# watch a log live
tail -f /var/log/syslog
# ports listening
ss -tlnp
# kill by port
fuser -k 8080/tcp
```

Canonical: https://g-e-l-w-a-v-e.github.io/posts/linux-one-liners.html
