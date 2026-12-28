#!/bin/bash
cd "$(dirname "$0")"
echo "=== 参政党 公認候補予定者データを最新化しています ==="
python3 scripts/update_candidates.py
if [ $? -eq 0 ]; then
  echo "更新が完了しました！ブラウザでマップを開きます..."
  open "index.html"
else
  echo "更新に失敗しました。"
fi
read -p "Enterキーを押して閉じてください..."
