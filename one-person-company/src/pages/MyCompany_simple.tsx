  // 简化版：只显示3D卡片内容，去掉重复的标题和背景
  return (
    <div className="w-full h-full flex items-center justify-center relative p-4">
      {/* 3D Carousel Container */}
      <div className="relative w-full max-w-6xl h-[600px] flex flex-col items-center justify-center">
        {/* 标题 */}
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-bold text-white mb-2">我的 AI 团队</h2>
          <p className="text-slate-400">管理您的 3D 虚拟业务协作部门</p>
        </div>

        {/* Carousel Container */}
        <div 
          className="carousel-container w-full h-full relative flex items-center justify-center"
          ref={containerRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
        >
          {/* 生成7张卡片 */}
          {teamMembers.map((member, index) => {
            const transformStyle = getCardTransform(index);
            const isCenter = centerCardIndex === index;
            const isHovered = hoveredCardIndex === index;
            const isClicked = clickedCardIndex === index;
            const isActive = isHovered || isClicked || isCenter;
            
            // 根据Z深度动态计算视觉属性
            const depthFactor = transformStyle.opacity; // 透明度已经反映了深度
            const normalizedDepth = (depthFactor - 0.1) / 0.9; // 标准化到0-1
            
            // 灰度值：后面的卡片更灰
            const grayscaleValue = Math.max(0, 0.7 - normalizedDepth * 0.7);
            // 发光强度：活动卡片更强
            const glowIntensity = isActive ? 1.0 : normalizedDepth * 0.5;
            // 缩放比例：活动卡片更大
            const activeScale = isActive ? 1.15 : 1.0;
            // 边框亮度
            const borderBrightness = isActive ? 0.7 : normalizedDepth * 0.3;
            
            return (
              <div 
                key={member.id}
                className={`carousel-card absolute w-64 h-96 glass-panel rounded-2xl p-6 flex flex-col items-center ${
                  isActive ? '!border-primary/50 border-2' : ''
                }`}
                style={{
                  transform: `${transformStyle.transform} scale(${activeScale})`,
                  opacity: transformStyle.opacity,
                  zIndex: transformStyle.zIndex + (isActive ? 100 : 0),
                  transition: isDragging ? 'none' : 'transform 0.4s ease-out, opacity 0.4s ease-out, filter 0.4s ease-out',
                  filter: `grayscale(${grayscaleValue})`,
                  boxShadow: isActive 
                    ? `0 0 60px rgba(236, 91, 19, ${glowIntensity * 0.8}), 0 0 30px rgba(236, 91, 19, ${glowIntensity * 0.5})`
                    : `0 0 20px rgba(236, 91, 19, ${glowIntensity * 0.3})`,
                  borderColor: `rgba(236, 91, 19, ${borderBrightness})`,
                  cursor: isDragging ? 'grabbing' : 'pointer'
                }}
                onMouseEnter={() => handleCardHover(index)}
                onMouseLeave={handleCardMouseLeave}
                onClick={() => handleCardClick(index)}
              >
                <div className={`w-full aspect-square ${isActive ? 'bg-primary/30' : 'bg-primary/10'} rounded-xl mb-4 overflow-hidden relative`}>
                  {isActive && (
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/50 to-transparent"></div>
                  )}
                  <img 
                    className="w-full h-full object-cover"
                    src={member.image}
                    alt={member.name}
                    style={{ 
                      filter: `grayscale(${grayscaleValue * 0.7})`
                    }}
                  />
                </div>
                <h3 className={`${isActive ? 'text-2xl font-black text-white' : 'text-lg font-bold text-white'} mb-1`}>
                  {member.name}
                </h3>
                <p className={`${isActive ? 'text-primary text-sm font-medium' : 'text-slate-400 text-xs text-center'} mb-${isActive ? '8' : '6'}`}>
                  {member.role}
                </p>
                
                {/* 统一的小组件 - 所有卡片都有 */}
                <div className={`flex gap-8 mt-auto py-2 ${isActive ? 'opacity-100' : 'opacity-40'}`}>
                  {cardActions.map((action, actionIndex) => (
                    <button
                      key={actionIndex}
                      className="flex flex-col items-center gap-1 group"
                      onClick={(e) => {
                        e.stopPropagation();
                        console.log(`${action.label} clicked for ${member.name}`);
                      }}
                    >
                      <span className={`material-symbols-outlined size-8 rounded-full flex items-center justify-center ${
                        isActive 
                          ? 'bg-primary/20 text-primary' 
                          : 'bg-white/5 text-slate-400 group-hover:bg-white/10 group-hover:text-white'
                      }`}>
                        {action.icon}
                      </span>
                      <span className={`text-xs ${isActive ? 'text-primary' : 'text-slate-400 group-hover:text-white'}`}>
                        {action.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Navigation Controls */}
        <div className="flex items-center gap-12 mt-12 z-30">
          <button 
            className="size-12 rounded-full border border-primary/40 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all"
            onClick={() => setRotationAngle(prev => prev + 51.43)}
          >
            <span className="material-symbols-outlined">chevron_left</span>
          </button>
          
          <div className="flex gap-2">
            {teamMembers.map((_, index) => {
              const isActive = hoveredCardIndex === index || clickedCardIndex === index || centerCardIndex === index;
              const isPrimaryActive = hoveredCardIndex === index || clickedCardIndex === index;
              
              return (
                <button
                  key={index}
                  className={`rounded-full transition-all focus:outline-none ${
                    isPrimaryActive
                      ? 'w-8 h-2 bg-primary'
                      : isActive
                      ? 'w-4 h-2 bg-primary/70'
                      : 'w-2 h-2 bg-primary/30 hover:bg-primary/50'
                  }`}
                  onClick={() => {
                    const targetAngle = (360 / 7) * index;
                    setRotationAngle(-targetAngle);
                    setClickedCardIndex(index);
                    setHoveredCardIndex(null);
                    setAutoRotate(false);
                  }}
                  aria-label={`跳转到第 ${index + 1} 张卡片`}
                ></button>
              );
            })}
          </div>
          
          <button 
            className="size-12 rounded-full border border-primary/40 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all"
            onClick={() => setRotationAngle(prev => prev - 51.43)}
          >
            <span className="material-symbols-outlined">chevron_right</span>
          </button>
        </div>
      </div>

      {/* 内联样式 - 保持与HTML一致 */}
      <style>{`
        body {
          background-color: #120a07;
          background-image: 
            radial-gradient(circle at 20% 30%, rgba(76, 29, 149, 0.15) 0%, transparent 50%),
            radial-gradient(circle at 80% 70%, rgba(30, 58, 138, 0.15) 0%, transparent 50%);
          background-attachment: fixed;
        }
        
        .glass-panel {
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
        }
        
        .carousel-container {
          perspective: 1200px;
          height: 500px;
        }
        
        .carousel-card {
          transition: transform 0.8s ease-out, opacity 0.8s ease-out;
          transform-style: preserve-3d;
        }
      `}</style>
    </div>
  );