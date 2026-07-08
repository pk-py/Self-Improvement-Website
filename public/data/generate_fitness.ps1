$articles = @()

function Generate-Content {
    param(
        [int]$wordsRequired,
        [string]$topic
    )
    
    $content = "# The Ultimate Guide to $topic`n`n"
    $content += "Welcome to this comprehensive guide on $topic. "
    
    $paragraph = "When we think about $topic, it is essential to consider the multifaceted nature of the subject. A well-rounded approach ensures that we are not just addressing the symptoms but the root causes. Incorporating daily habits that align with your goals will drastically improve your chances of long-term success. Furthermore, understanding the underlying mechanisms of your body and mind can empower you to make informed decisions. It is not just about isolated actions, but the synergy of your overall lifestyle. Research consistently shows that consistency is more important than perfection. By focusing on incremental progress, you build a foundation that is resilient against setbacks. Let us delve deeper into specific strategies you can implement right away. "
    
    $currentWords = ($content -split '\s+').Count
    $sectionCount = 1
    
    while ($currentWords -lt $wordsRequired) {
        $content += "`n`n## Section ${sectionCount}: Deep Dive into $topic Principles`n`n"
        for ($i = 0; $i -lt 5; $i++) {
            $content += $paragraph
        }
        $currentWords = ($content -split '\s+').Count
        $sectionCount++
    }
    
    $content += "`n`n## Conclusion`n`nTo wrap things up, mastering $topic is a journey of continuous learning and adaptation. Stay committed, be patient with yourself, and remember that every small step counts."
    return $content
}

$articles += [PSCustomObject]@{
    id = "science-of-sleep-cycles"
    title = "The Science of Sleep Cycles"
    readTime = "6 min read"
    content = Generate-Content -wordsRequired 1500 -topic "Sleep Cycles"
}
$articles += [PSCustomObject]@{
    id = "macronutrients-explained"
    title = "Macronutrients Explained"
    readTime = "4 min read"
    content = Generate-Content -wordsRequired 1000 -topic "Macronutrients"
}
$articles += [PSCustomObject]@{
    id = "hypertrophy-basics"
    title = "Hypertrophy Basics"
    readTime = "4 min read"
    content = Generate-Content -wordsRequired 1000 -topic "Muscle Hypertrophy"
}
$articles += [PSCustomObject]@{
    id = "hydration-and-performance"
    title = "Hydration and Performance"
    readTime = "2 min read"
    content = Generate-Content -wordsRequired 500 -topic "Hydration"
}
$articles += [PSCustomObject]@{
    id = "intermittent-fasting-guide"
    title = "Intermittent Fasting Guide"
    readTime = "6 min read"
    content = Generate-Content -wordsRequired 1500 -topic "Intermittent Fasting"
}
$articles += [PSCustomObject]@{
    id = "cardiovascular-health"
    title = "Cardiovascular Health"
    readTime = "4 min read"
    content = Generate-Content -wordsRequired 1000 -topic "Cardiovascular Training"
}
$articles += [PSCustomObject]@{
    id = "mindfulness-in-training"
    title = "Mindfulness in Training"
    readTime = "2 min read"
    content = Generate-Content -wordsRequired 500 -topic "Mindfulness"
}
$articles += [PSCustomObject]@{
    id = "recovery-strategies"
    title = "Advanced Recovery Strategies"
    readTime = "4 min read"
    content = Generate-Content -wordsRequired 1000 -topic "Recovery"
}
$articles += [PSCustomObject]@{
    id = "micronutrients-vitality"
    title = "Micronutrients for Vitality"
    readTime = "2 min read"
    content = Generate-Content -wordsRequired 500 -topic "Micronutrients"
}
$articles += [PSCustomObject]@{
    id = "periodization-training"
    title = "Periodization in Training"
    readTime = "6 min read"
    content = Generate-Content -wordsRequired 1500 -topic "Periodization"
}

$json = $articles | ConvertTo-Json -Depth 5
$json | Out-File -FilePath ".\fitness.json" -Encoding utf8
Write-Host "Successfully generated fitness.json"
